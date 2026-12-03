from fastapi import FastAPI, APIRouter, HTTPException
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
import os
import logging
from pathlib import Path
from pydantic import BaseModel, Field, ConfigDict
from typing import List, Optional
import uuid
from datetime import datetime, timezone

from printful_client import (
    PrintfulError,
    create_order,
    get_sync_product,
    is_configured,
    list_sync_products,
    normalize_sync_product,
)

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / ".env")

mongo_url = os.environ.get("MONGO_URL")
db_name = os.environ.get("DB_NAME", "deutsche_eroberung")
client = None
db = None
if mongo_url:
    from motor.motor_asyncio import AsyncIOMotorClient

    client = AsyncIOMotorClient(mongo_url)
    db = client[db_name]

app = FastAPI(title="Deutsche Eroberung API", version="1.0.0")
api_router = APIRouter(prefix="/api")


class StatusCheck(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    client_name: str
    timestamp: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))


class StatusCheckCreate(BaseModel):
    client_name: str


class CheckoutItem(BaseModel):
    syncVariantId: str
    quantity: int = Field(ge=1, le=20)
    name: Optional[str] = None
    price: Optional[str] = None


class CheckoutAddress(BaseModel):
    name: str
    email: str
    address1: str
    address2: Optional[str] = None
    city: str
    stateCode: Optional[str] = None
    countryCode: str = "DE"
    zip: str
    phone: Optional[str] = None


class CheckoutRequest(BaseModel):
    items: List[CheckoutItem]
    recipient: CheckoutAddress
    confirm: bool = False


@api_router.get("/")
async def root():
    return {
        "message": "Deutsche Eroberung API",
        "shop": {"printfulConfigured": is_configured()},
    }


@api_router.get("/shop/status")
async def shop_status():
    return {"printfulConfigured": is_configured()}


@api_router.get("/shop/products")
async def shop_products():
    if not is_configured():
        return {"source": "unconfigured", "products": []}
    try:
        raw = await list_sync_products()
        products = []
        for item in raw:
            # List payload is shallow — normalize and flag needsDetail
            normalized = normalize_sync_product(item if "sync_product" in item else {"sync_product": item})
            if normalized:
                products.append(normalized)
        return {"source": "printful", "products": products}
    except PrintfulError as err:
        raise HTTPException(status_code=err.status or 502, detail=str(err)) from err


@api_router.get("/shop/products/{product_id}")
async def shop_product(product_id: str):
    if not is_configured():
        raise HTTPException(status_code=503, detail="Printful is not configured")
    try:
        raw = await get_sync_product(product_id)
        product = normalize_sync_product(raw)
        if not product:
            raise HTTPException(status_code=404, detail="Product not found")
        return {"source": "printful", "product": product}
    except PrintfulError as err:
        raise HTTPException(status_code=err.status or 502, detail=str(err)) from err


@api_router.post("/shop/checkout")
async def shop_checkout(body: CheckoutRequest):
    """Create a Printful order (draft by default). Payment is handled separately;
    this submits the print job / draft to Printful for fulfillment."""
    if not is_configured():
        raise HTTPException(status_code=503, detail="Printful is not configured")
    if not body.items:
        raise HTTPException(status_code=400, detail="Cart is empty")

    payload = {
        "recipient": {
            "name": body.recipient.name,
            "email": body.recipient.email,
            "address1": body.recipient.address1,
            "address2": body.recipient.address2 or "",
            "city": body.recipient.city,
            "state_code": body.recipient.stateCode or "",
            "country_code": body.recipient.countryCode,
            "zip": body.recipient.zip,
            "phone": body.recipient.phone or "",
        },
        "items": [
            {
                "sync_variant_id": int(item.syncVariantId) if item.syncVariantId.isdigit() else item.syncVariantId,
                "quantity": item.quantity,
                "name": item.name,
                "retail_price": item.price,
            }
            for item in body.items
        ],
    }
    try:
        order = await create_order(payload, confirm=body.confirm)
        return {"source": "printful", "order": order}
    except PrintfulError as err:
        raise HTTPException(status_code=err.status or 502, detail=str(err)) from err


@api_router.post("/status", response_model=StatusCheck)
async def create_status_check(input: StatusCheckCreate):
    if db is None:
        raise HTTPException(status_code=503, detail="Database is not configured")
    status_obj = StatusCheck(**input.model_dump())
    doc = status_obj.model_dump()
    doc["timestamp"] = doc["timestamp"].isoformat()
    await db.status_checks.insert_one(doc)
    return status_obj


@api_router.get("/status", response_model=List[StatusCheck])
async def get_status_checks():
    if db is None:
        raise HTTPException(status_code=503, detail="Database is not configured")
    status_checks = await db.status_checks.find({}, {"_id": 0}).to_list(1000)
    for check in status_checks:
        if isinstance(check["timestamp"], str):
            check["timestamp"] = datetime.fromisoformat(check["timestamp"])
    return status_checks


app.include_router(api_router)
app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get("CORS_ORIGINS", "*").split(","),
    allow_methods=["*"],
    allow_headers=["*"],
)

logging.basicConfig(level=logging.INFO, format="%(asctime)s - %(name)s - %(levelname)s - %(message)s")


@app.on_event("shutdown")
async def shutdown_db_client():
    if client is not None:
        client.close()

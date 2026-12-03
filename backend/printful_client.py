"""Printful Sync Products + Orders client (API v1).

Docs: https://developers.printful.com/docs/
Auth: Authorization: Bearer <private token>
Account tokens also need X-PF-Store-Id.
"""
from __future__ import annotations

import os
from typing import Any, Optional

import httpx

PRINTFUL_BASE = "https://api.printful.com"


class PrintfulError(Exception):
    def __init__(self, message: str, status: int | None = None):
        super().__init__(message)
        self.status = status


def _headers() -> dict[str, str]:
    token = os.environ.get("PRINTFUL_API_TOKEN", "").strip()
    if not token:
        raise PrintfulError("PRINTFUL_API_TOKEN is not configured", status=503)
    headers = {
        "Authorization": f"Bearer {token}",
        "Content-Type": "application/json",
    }
    store_id = os.environ.get("PRINTFUL_STORE_ID", "").strip()
    if store_id:
        headers["X-PF-Store-Id"] = store_id
    return headers


async def _request(method: str, path: str, **kwargs) -> Any:
    async with httpx.AsyncClient(base_url=PRINTFUL_BASE, timeout=30.0) as client:
        res = await client.request(method, path, headers=_headers(), **kwargs)
        try:
            data = res.json()
        except Exception:
            data = {"result": None, "error": res.text}
        if res.status_code >= 400:
            msg = data.get("error") if isinstance(data, dict) else res.text
            if isinstance(msg, dict):
                msg = msg.get("message") or str(msg)
            raise PrintfulError(str(msg or res.reason_phrase), status=res.status_code)
        return data.get("result", data)


def is_configured() -> bool:
    return bool(os.environ.get("PRINTFUL_API_TOKEN", "").strip())


async def list_sync_products(limit: int = 100, offset: int = 0) -> list[dict]:
    result = await _request(
        "GET",
        "/store/products",
        params={"limit": limit, "offset": offset},
    )
    return result if isinstance(result, list) else []


async def get_sync_product(product_id: str | int) -> dict:
    result = await _request("GET", f"/store/products/{product_id}")
    return result if isinstance(result, dict) else {}


async def create_order(payload: dict, confirm: bool = False) -> dict:
    """Create a Printful order. confirm=False keeps it as a draft/estimate-friendly order."""
    result = await _request(
        "POST",
        "/orders",
        params={"confirm": int(confirm)},
        json=payload,
    )
    return result if isinstance(result, dict) else {}


def normalize_sync_product(raw: dict) -> Optional[dict]:
    """Map a Printful sync product (list or detail payload) into our shop shape."""
    sync = raw.get("sync_product") or raw
    variants = raw.get("sync_variants") or []
    if not sync:
        return None

    pid = str(sync.get("id") or "")
    name = sync.get("name") or "Produkt"
    image = sync.get("thumbnail_url") or sync.get("image") or ""
    if not image and variants:
        image = variants[0].get("product", {}).get("image") or variants[0].get("files", [{}])[0].get("preview_url") or ""

    shop_variants = []
    for v in variants:
        price = v.get("retail_price") or v.get("price") or "0.00"
        shop_variants.append({
            "id": str(v.get("id")),
            "externalId": v.get("external_id"),
            "name": v.get("name") or name,
            "sku": v.get("sku"),
            "price": float(price),
            "currency": v.get("currency") or "EUR",
            "size": (v.get("size") or _extract_option(v, "size")),
            "color": (v.get("color") or _extract_option(v, "color")),
            "inStock": v.get("availability_status") != "discontinued",
            "printfulVariantId": v.get("variant_id") or v.get("product", {}).get("variant_id"),
            "image": (v.get("product") or {}).get("image") or image,
        })

    if not shop_variants and sync.get("variants") is not None:
        # List endpoint only returns a count — mark as needing detail fetch.
        return {
            "id": pid,
            "slug": f"printful-{pid}",
            "source": "printful",
            "name": name,
            "description": "",
            "image": image,
            "images": [image] if image else [],
            "category": "Merch",
            "fromPrice": None,
            "currency": "EUR",
            "variants": [],
            "variantCount": sync.get("variants") or 0,
            "needsDetail": True,
        }

    prices = [x["price"] for x in shop_variants if x["price"] is not None]
    return {
        "id": pid,
        "slug": f"printful-{pid}",
        "source": "printful",
        "name": name,
        "description": sync.get("description") or f"On-demand über Printful · {name}",
        "image": image,
        "images": list({*(v["image"] for v in shop_variants if v.get("image")), image} - {""}),
        "category": "Merch",
        "fromPrice": min(prices) if prices else None,
        "currency": shop_variants[0]["currency"] if shop_variants else "EUR",
        "variants": shop_variants,
        "variantCount": len(shop_variants),
        "needsDetail": False,
    }


def _extract_option(variant: dict, key: str) -> str | None:
    for opt in variant.get("product", {}).get("product_options") or []:
        if str(opt.get("id") or opt.get("name") or "").lower() == key:
            return opt.get("value")
    return None

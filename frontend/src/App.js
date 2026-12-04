import "@/App.css";
import { BrowserRouter } from "react-router-dom";
import { Toaster } from "@/components/ui/sonner";
import { StoreProvider } from "@/lib/store";
import { AuthProvider } from "@/lib/auth";
import { CartProvider } from "@/lib/cart";
import { RankUpOverlay } from "@/components/RankUpOverlay";
import { MusicToggle } from "@/components/MusicToggle";
import { ScrollToTop } from "@/components/ScrollToTop";
import { AppRoutes } from "@/routes";

function App() {
  return (
    <AuthProvider>
      <StoreProvider>
        <CartProvider>
          <BrowserRouter>
            <ScrollToTop />
            <AppRoutes />
            <RankUpOverlay />
            <MusicToggle />
          </BrowserRouter>
          <Toaster position="top-center" richColors />
        </CartProvider>
      </StoreProvider>
    </AuthProvider>
  );
}

export default App;

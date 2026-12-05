import { Routes, Route, Navigate, useLocation } from "react-router-dom";
import Layout from "@/components/Layout";
import { RequireAuth } from "@/components/RequireAuth";
import { RequireAdmin } from "@/components/RequireAdmin";
import { ReaderShell } from "@/components/site/reader-shell";
import { REDAKTION_ENABLED, SHOP_ENABLED } from "@/lib/features";
import Landing from "@/pages/Landing";
import Legal from "@/pages/Legal";
import Learn from "@/pages/Learn";
import SeasonPage from "@/pages/SeasonPage";
import ArticlePage from "@/pages/ArticlePage";
import QuestPage from "@/pages/QuestPage";
import PeriodicQuiz from "@/pages/PeriodicQuiz";
import Missions from "@/pages/Missions";
import Duel from "@/pages/Duel";
import Leaderboard from "@/pages/Leaderboard";
import Profile from "@/pages/Profile";
import Admin from "@/pages/Admin";
import Shop from "@/pages/Shop";
import ShopProduct from "@/pages/ShopProduct";
import ShopCheckout from "@/pages/ShopCheckout";
import Auth from "@/pages/Auth";

function LegacyRedirect() {
  const { pathname, search } = useLocation();
  if (pathname === "/admin") {
    const target = REDAKTION_ENABLED ? "/spiel/redaktion" : "/spiel";
    return <Navigate to={`${target}${search}`} replace />;
  }
  return <Navigate to={`/spiel${pathname}${search}`} replace />;
}

function AppShop({ embedded }) {
  const basePath = embedded ? "/spiel/shop" : "/shop";
  return <Shop embedded={embedded} basePath={basePath} />;
}

function AppShopProduct({ embedded }) {
  const basePath = embedded ? "/spiel/shop" : "/shop";
  return <ShopProduct embedded={embedded} basePath={basePath} />;
}

function AppShopCheckout({ embedded }) {
  const basePath = embedded ? "/spiel/shop" : "/shop";
  return <ShopCheckout embedded={embedded} basePath={basePath} />;
}

function Protected({ children }) {
  return <RequireAuth>{children}</RequireAuth>;
}

export function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Landing />} />
      <Route path="/impressum" element={<Legal type="impressum" />} />
      <Route path="/datenschutz" element={<Legal type="datenschutz" />} />
      <Route path="/registrieren" element={<Auth mode="signup" />} />
      <Route path="/anmelden" element={<Auth mode="login" />} />
      {SHOP_ENABLED ? (
        <>
          <Route path="/shop" element={<AppShop embedded={false} />} />
          <Route path="/shop/checkout" element={<AppShopCheckout embedded={false} />} />
          <Route path="/shop/:slug" element={<AppShopProduct embedded={false} />} />
        </>
      ) : (
        <>
          <Route path="/shop" element={<Navigate to="/" replace />} />
          <Route path="/shop/checkout" element={<Navigate to="/" replace />} />
          <Route path="/shop/:slug" element={<Navigate to="/" replace />} />
        </>
      )}

      {/* Public reader routes (season + articles) — no login required */}
      <Route element={<ReaderShell />}>
        <Route path="/spiel/epoche/:eraId" element={<SeasonPage />} />
        <Route path="/spiel/epoche/:eraId/artikel/:articleId" element={<ArticlePage />} />
      </Route>

      {/* Protected game routes */}
      <Route path="/spiel" element={<Protected><Layout /></Protected>}>
        <Route index element={<Learn />} />
        <Route path="missionen" element={<Missions />} />
        <Route path="duell" element={<Duel />} />
        <Route path="rangliste" element={<Leaderboard />} />
        <Route path="profil" element={<Profile />} />
        {SHOP_ENABLED ? (
          <>
            <Route path="shop" element={<AppShop embedded />} />
            <Route path="shop/checkout" element={<AppShopCheckout embedded />} />
            <Route path="shop/:slug" element={<AppShopProduct embedded />} />
          </>
        ) : (
          <>
            <Route path="shop" element={<Navigate to="/spiel" replace />} />
            <Route path="shop/checkout" element={<Navigate to="/spiel" replace />} />
            <Route path="shop/:slug" element={<Navigate to="/spiel" replace />} />
          </>
        )}
        {REDAKTION_ENABLED ? (
          <Route path="redaktion" element={<RequireAdmin><Admin /></RequireAdmin>} />
        ) : (
          <Route path="redaktion" element={<Navigate to="/spiel" replace />} />
        )}
      </Route>

      <Route path="/spiel/epoche/:eraId/quest/:questId" element={<Protected><QuestPage /></Protected>} />
      <Route path="/spiel/quiz/:type" element={<Protected><PeriodicQuiz /></Protected>} />
      <Route path="/eroberung" element={<Navigate to="/spiel" replace />} />
      <Route path="/epoche/*" element={<LegacyRedirect />} />
      <Route path="/missionen" element={<LegacyRedirect />} />
      <Route path="/duell" element={<LegacyRedirect />} />
      <Route path="/rangliste" element={<LegacyRedirect />} />
      <Route path="/profil" element={<LegacyRedirect />} />
      <Route path="/quiz/*" element={<LegacyRedirect />} />
      <Route path="/admin" element={<LegacyRedirect />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

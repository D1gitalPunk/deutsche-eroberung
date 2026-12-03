import React from "react";
import ReactDOM from "react-dom/client";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import "@/index.css";
import App from "@/App";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 60_000,
      refetchOnWindowFocus: false,
    },
  },
});

// CRA's runtime error overlay re-throws NotFoundError from insertBefore/removeChild
 // (often caused by HMR, browser extensions, or portal teardown) and then crashes
 // again while drawing the overlay — a cascade of "Uncaught runtime errors".
 // Swallow only that specific DOM exception so the app keeps running.
function isBenignDomRace(msg) {
  return typeof msg === "string" && (
    msg.includes("insertBefore") || msg.includes("removeChild")
  ) && msg.includes("not a child");
}
window.addEventListener("error", (e) => {
  if (isBenignDomRace(e.message)) {
    e.preventDefault();
    e.stopImmediatePropagation();
  }
});
window.addEventListener("unhandledrejection", (e) => {
  const msg = e.reason?.message || String(e.reason || "");
  if (isBenignDomRace(msg)) e.preventDefault();
});

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <QueryClientProvider client={queryClient}>
    <App />
  </QueryClientProvider>,
);

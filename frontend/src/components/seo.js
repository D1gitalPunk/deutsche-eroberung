import { useEffect } from "react";
import { seoToHeadTags } from "@/lib/seo";

const MANAGED = "data-de-seo";

function clearManaged() {
  if (typeof document === "undefined") return;
  document.head.querySelectorAll(`[${MANAGED}]`).forEach((el) => el.remove());
}

function applySeo(seo) {
  if (typeof document === "undefined" || !seo) return;
  clearManaged();
  // Drop the shell/generic description so only the page-specific managed tag remains
  document.head.querySelectorAll('meta[name="description"]:not([data-de-seo])').forEach((el) => el.remove());
  const tags = seoToHeadTags(seo);
  tags.forEach((item) => {
    if (item.tag === "title") {
      document.title = item.children || "";
      return;
    }
    const el = document.createElement(item.tag);
    el.setAttribute(MANAGED, "1");
    Object.entries(item.attrs || {}).forEach(([k, v]) => {
      if (v != null) el.setAttribute(k, v);
    });
    if (item.children != null) el.textContent = item.children;
    document.head.appendChild(el);
  });
}

/** Client-side head manager for public season/article pages. */
export function Seo(props) {
  useEffect(() => {
    applySeo(props);
    return () => clearManaged();
  }, [props.title, props.description, props.canonical, props.image, props.noindex]); // eslint-disable-line react-hooks/exhaustive-deps
  return null;
}

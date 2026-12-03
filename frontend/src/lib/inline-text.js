import { Link } from "react-router-dom";
import { createElement } from "react";

/**
 * Parse a small inline markup subset: **bold** and [label](/path).
 * Returns an array of React nodes.
 */
export function parseInline(text) {
  const src = String(text ?? "");
  const nodes = [];
  const re = /(\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\))/g;
  let last = 0;
  let match;
  let key = 0;
  while ((match = re.exec(src)) !== null) {
    if (match.index > last) nodes.push(src.slice(last, match.index));
    const token = match[0];
    if (token.startsWith("**")) {
      nodes.push(createElement("strong", { key: key++ }, token.slice(2, -2)));
    } else {
      const m = token.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
      if (m) {
        const [, label, href] = m;
        if (href.startsWith("/")) {
          nodes.push(createElement(Link, { key: key++, to: href, className: "font-extrabold text-[#8A2F2F] underline underline-offset-2 hover:text-[#5E1E1E]" }, label));
        } else {
          nodes.push(createElement("a", { key: key++, href, target: "_blank", rel: "noopener noreferrer", className: "font-extrabold text-[#8A2F2F] underline underline-offset-2" }, label));
        }
      } else {
        nodes.push(token);
      }
    }
    last = match.index + token.length;
  }
  if (last < src.length) nodes.push(src.slice(last));
  return nodes;
}

/** Strip markup for plain-text length / SEO. */
export function stripInline(text) {
  return String(text ?? "")
    .replace(/\*\*([^*]+)\*\*/g, "$1")
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1");
}

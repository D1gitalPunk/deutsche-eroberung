import { parseInline } from "@/lib/inline-text";

export function Inline({ text, as: Tag = "span", className }) {
  return <Tag className={className}>{parseInline(text)}</Tag>;
}

import React from "react";
import { Send } from "lucide-react";

export default function LineContactButton({ label = "LINE 諮詢" }) {
  const url = import.meta.env.VITE_LINE_URL || "https://line.me/R/ti/p/@your-line-id";
  return <a className="button button--ghost" href={url} target="_blank" rel="noreferrer"><Send size={17} />{label}</a>;
}

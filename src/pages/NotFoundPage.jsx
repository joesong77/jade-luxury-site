import React from "react";
import { Link } from "react-router-dom";
import SEO from "../components/SEO/SEO.jsx";

export default function NotFoundPage() {
  return (
    <section className="page section-pad">
      <SEO title="頁面不存在" description="找不到指定頁面。" />
      <div className="reading"><h1>這裡沒有這件珠寶。</h1><p>頁面可能已移動，或作品已進入私人收藏。</p><Link className="button" to="/">回首頁</Link></div>
    </section>
  );
}

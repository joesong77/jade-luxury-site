import React from "react";
import SEO from "../components/SEO/SEO.jsx";
import AppointmentSection from "../sections/AppointmentSection/AppointmentSection.jsx";

export default function BrandStoryPage() {
  return (
    <>
      <section className="page brand-page section-pad">
        <SEO title="品牌故事" description="璞衡以天然翡翠、克制金工與私人鑑賞服務打造可傳世的珠寶作品。" path="/brand" />
        <div className="container brand-page__layout">
          <div><p>Brand Story</p><h1>將東方玉石的安定感，帶進現代珠寶比例。</h1></div>
          <div><p>璞衡從天然翡翠的質地出發，保留玉石自身紋理與光感。每件作品都經過材料篩選、比例推敲、鑲嵌測試與配戴平衡調整。</p><p>我們不追求過度裝飾，而是讓翡翠在安靜的留白中，呈現能被長久凝視的力量。</p></div>
        </div>
      </section>
      <AppointmentSection />
    </>
  );
}

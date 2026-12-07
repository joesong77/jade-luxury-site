import React from "react";
import SEO from "../components/SEO/SEO.jsx";
import HeroSection from "../sections/HeroSection/HeroSection.jsx";
import BrandStatement from "../sections/BrandStatement/BrandStatement.jsx";
import FeaturedCollections from "../sections/FeaturedCollections/FeaturedCollections.jsx";
import CraftsmanshipSection from "../sections/CraftsmanshipSection/CraftsmanshipSection.jsx";
import JadeDetailSection from "../sections/JadeDetailSection/JadeDetailSection.jsx";
import SelectedJewelry from "../sections/SelectedJewelry/SelectedJewelry.jsx";
import AppointmentSection from "../sections/AppointmentSection/AppointmentSection.jsx";
import "./HomePage.css";

export default function HomePage() {
  return (
    <div className="home-page">
      <SEO title="天然翡翠高級珠寶" description="璞衡 Jade Maison 是高級翡翠玉珠寶牌，提供天然 A 貨翡翠、私人鑑賞與珠寶訂製服務。" jsonLd={{ "@context": "https://schema.org", "@type": "Organization", name: "璞衡 Jade Maison" }} />
      <HeroSection />
      <BrandStatement />
      <FeaturedCollections />
      <CraftsmanshipSection />
      <JadeDetailSection />
      <SelectedJewelry />
      <AppointmentSection />
    </div>
  );
}

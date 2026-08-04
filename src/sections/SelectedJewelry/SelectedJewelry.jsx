import React from "react";
import { Link } from "react-router-dom";
import ProductCard from "../../components/ProductCard/ProductCard.jsx";
import SectionHeading from "../../components/SectionHeading/SectionHeading.jsx";
import { products } from "../../data/products.js";
import "./SelectedJewelry.css";

export default function SelectedJewelry() {
  return (
    <section className="selected-jewelry section-pad">
      <div className="container">
        <SectionHeading eyebrow="Selected Jewelry" title="精選收藏。">每件作品皆可安排私人鑑賞，價格洽詢作品會由顧問回覆。</SectionHeading>
        <div className="selected-jewelry__grid">
          {products.filter((product) => product.featured).map((product) => <ProductCard key={product.id} product={product} />)}
        </div>
        <Link className="button" to="/collections">查看全部珠寶</Link>
      </div>
    </section>
  );
}

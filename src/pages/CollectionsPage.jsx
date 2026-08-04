import React from "react";
import { useMemo, useState } from "react";
import { useParams } from "react-router-dom";
import SEO from "../components/SEO/SEO.jsx";
import ProductCard from "../components/ProductCard/ProductCard.jsx";
import ProductFilter from "../components/ProductFilter/ProductFilter.jsx";
import SectionHeading from "../components/SectionHeading/SectionHeading.jsx";
import { products } from "../data/products.js";
import { filterProducts } from "../utils/filterProducts.js";

export default function CollectionsPage() {
  const { category } = useParams();
  const [filters, setFilters] = useState({ category: category || "all", priceMode: "all", certificateOnly: false, query: "" });
  const visibleProducts = useMemo(() => filterProducts(products, filters), [filters]);
  return (
    <section className="page page--collections section-pad">
      <SEO title="珠寶系列" description="瀏覽璞衡的翡翠手鐲、胸墜、戒指與高級珠寶系列。" path="/collections" />
      <div className="container">
        <SectionHeading eyebrow="Collections" title="珠寶系列">依照作品形式、價格模式與證書篩選，找到最適合預約鑑賞的作品。</SectionHeading>
        <div className="collections-layout">
          <ProductFilter filters={filters} onChange={setFilters} />
          <div className="product-grid">
            {visibleProducts.map((product) => <ProductCard key={product.id} product={product} />)}
            {visibleProducts.length === 0 && <p className="empty-state">沒有符合條件的作品。</p>}
          </div>
        </div>
      </div>
    </section>
  );
}

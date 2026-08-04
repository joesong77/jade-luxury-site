import React from "react";
import { SlidersHorizontal } from "lucide-react";
import "./ProductFilter.css";

export default function ProductFilter({ filters, onChange }) {
  const update = (key, value) => onChange({ ...filters, [key]: value });
  return (
    <aside className="product-filter" aria-label="商品篩選">
      <div className="product-filter__title"><SlidersHorizontal size={18} /> 篩選</div>
      <label>搜尋<input value={filters.query} onChange={(event) => update("query", event.target.value)} placeholder="手鐲、蛋面、冰種" /></label>
      <label>系列<select value={filters.category} onChange={(event) => update("category", event.target.value)}><option value="all">全部</option><option value="bangle">手鐲</option><option value="pendant">胸墜</option><option value="ring">戒指</option><option value="necklace">高級珠寶</option></select></label>
      <label>價格<select value={filters.priceMode} onChange={(event) => update("priceMode", event.target.value)}><option value="all">全部</option><option value="priced">可線上付款</option><option value="request">價格洽詢</option></select></label>
      <label className="product-filter__check"><input type="checkbox" checked={filters.certificateOnly} onChange={(event) => update("certificateOnly", event.target.checked)} /> 只看附證書</label>
    </aside>
  );
}

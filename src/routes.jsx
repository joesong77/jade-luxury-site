import React from "react";
import { products } from "./data/products.js";
import { articles } from "./data/articles.js";

export const routes = [
  { path: "/", label: "首頁" },
  { path: "/collections", label: "珠寶系列" },
  { path: "/knowledge", label: "翡翠知識" },
  { path: "/brand", label: "品牌故事" },
  { path: "/appointment", label: "私人鑑賞" }
];

export const productRoutes = products.map((item) => `/products/${item.slug}`);
export const articleRoutes = articles.map((item) => `/knowledge/${item.slug}`);

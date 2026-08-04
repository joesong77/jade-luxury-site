import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import FavoriteButton from "../FavoriteButton/FavoriteButton.jsx";
import { formatPrice } from "../../utils/formatPrice.js";
import "./ProductCard.css";

function ProductCard({ product }) {
  return (
    <motion.article className="product-card" whileHover={{ y: -6 }} transition={{ duration: 0.22 }}>
      <Link to={`/products/${product.slug}`} className="product-card__image-wrap" aria-label={`查看 ${product.name}`}>
        <img src={product.images[0]} alt={product.name} loading="lazy" decoding="async" width="900" height="1200" />
      </Link>
      <div className="product-card__body">
        <div>
          <p className="product-card__eyebrow">{product.englishName}</p>
          <h3><Link to={`/products/${product.slug}`}>{product.name}</Link></h3>
        </div>
        <FavoriteButton productId={product.id} />
        <p>{product.description}</p>
        <span>{formatPrice(product.price)}</span>
      </div>
    </motion.article>
  );
}

export default ProductCard;

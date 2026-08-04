import React from "react";
import { Heart } from "lucide-react";
import { useFavorites } from "../../context/FavoriteContext.jsx";
import "./FavoriteButton.css";

export default function FavoriteButton({ productId }) {
  const { favoriteIds, toggleFavorite } = useFavorites();
  const active = favoriteIds.includes(productId);
  return (
    <button className={`favorite-button ${active ? "favorite-button--active" : ""}`} onClick={() => toggleFavorite(productId)} aria-label={active ? "移除收藏" : "加入收藏"}>
      <Heart size={18} fill={active ? "currentColor" : "none"} />
    </button>
  );
}

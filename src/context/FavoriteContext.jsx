import React from "react";
import { createContext, useCallback, useContext, useMemo, useState } from "react";

const FavoriteContext = createContext(null);

export function FavoriteProvider({ children }) {
  const [favoriteIds, setFavoriteIds] = useState([]);
  const toggleFavorite = useCallback((id) => {
    setFavoriteIds((current) => current.includes(id) ? current.filter((item) => item !== id) : [...current, id]);
  }, []);
  const value = useMemo(() => ({ favoriteIds, toggleFavorite }), [favoriteIds, toggleFavorite]);
  return <FavoriteContext.Provider value={value}>{children}</FavoriteContext.Provider>;
}

export function useFavorites() {
  const context = useContext(FavoriteContext);
  if (!context) throw new Error("useFavorites must be used inside FavoriteProvider");
  return context;
}

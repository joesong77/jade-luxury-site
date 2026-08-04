import React from "react";
import { useEffect, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Menu, Search, X, Heart } from "lucide-react";
import useScrollDirection from "../../hooks/useScrollDirection.js";
import useBodyScrollLock from "../../hooks/useBodyScrollLock.js";
import { routes } from "../../routes.jsx";
import "./Header.css";

export default function Header() {
  const { direction, isTop } = useScrollDirection();
  const [open, setOpen] = useState(false);
  useBodyScrollLock(open);

  useEffect(() => {
    const onKeyDown = (event) => event.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const headerClass = ["site-header", isTop ? "site-header--top" : "", direction === "down" && !open ? "site-header--hidden" : ""].filter(Boolean).join(" ");

  return (
    <header className={headerClass}>
      <Link className="site-header__brand" to="/" aria-label="璞衡 Jade Maison 首頁">
        <span className="site-header__mark">璞</span>
        <span>Jade Maison</span>
      </Link>
      <nav className="site-header__nav" aria-label="主要導覽">
        {routes.slice(1).map((route) => <NavLink key={route.path} to={route.path}>{route.label}</NavLink>)}
      </nav>
      <div className="site-header__actions">
        <button className="icon-button" aria-label="搜尋"><Search size={18} /></button>
        <Link className="icon-button" to="/collections" aria-label="收藏清單"><Heart size={18} /></Link>
        <button className="icon-button site-header__menu-button" aria-label="開啟選單" onClick={() => setOpen(true)}><Menu size={20} /></button>
      </div>
      <div className={`mobile-menu ${open ? "mobile-menu--open" : ""}`} role="dialog" aria-modal="true" aria-label="行動導覽">
        <button className="icon-button mobile-menu__close" aria-label="關閉選單" onClick={() => setOpen(false)}><X size={22} /></button>
        <Link className="mobile-menu__brand" to="/" onClick={() => setOpen(false)}>Jade Maison</Link>
        {routes.map((route) => <NavLink key={route.path} to={route.path} onClick={() => setOpen(false)}>{route.label}</NavLink>)}
      </div>
    </header>
  );
}

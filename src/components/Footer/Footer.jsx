import React from "react";
import { Link } from "react-router-dom";
import { Instagram, Mail, MapPin } from "lucide-react";
import "./Footer.css";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-footer__inner">
        <div>
          <Link className="site-footer__brand" to="/">璞衡 Jade Maison</Link>
          <p>以翡翠為主角的高級珠寶品牌，專注天然玉石、安靜比例與世代收藏。</p>
        </div>
        <nav aria-label="頁尾導覽">
          <Link to="/collections">珠寶系列</Link>
          <Link to="/knowledge">翡翠知識</Link>
          <Link to="/brand">品牌故事</Link>
          <Link to="/appointment">私人鑑賞</Link>
        </nav>
        <address>
          <span><MapPin size={16} /> Taipei, Taiwan</span>
          <span><Mail size={16} /> concierge@jade-maison.example</span>
          <span><Instagram size={16} /> @jademaison</span>
        </address>
      </div>
    </footer>
  );
}

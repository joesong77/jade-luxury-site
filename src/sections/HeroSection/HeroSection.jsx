import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import "./HeroSection.css";

export default function HeroSection() {
  return (
    <section className="hero-section">
      <img src="https://images.unsplash.com/photo-1617038220319-276d3cfab638?auto=format&fit=crop&w=1920&q=88" alt="高級翡翠手鐲在柔和光線中呈現深綠色澤" width="1920" height="1080" loading="eager" decoding="async" fetchPriority="high" />
      <div className="hero-section__content">
        <motion.p initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>Natural Jadeite High Jewelry</motion.p>
        <motion.h1 initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.22 }}>璞衡 Jade Maison</motion.h1>
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.42 }}>
          <p>Timeless Jade, Crafted for Generations.</p>
          <Link className="button button--light" to="/collections">探索系列</Link>
        </motion.div>
      </div>
      <span className="hero-section__indicator">Scroll</span>
    </section>
  );
}

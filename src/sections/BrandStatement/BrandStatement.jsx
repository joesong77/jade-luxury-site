import React from "react";
import { motion } from "framer-motion";
import "./BrandStatement.css";

export default function BrandStatement() {
  return (
    <section className="brand-statement section-pad">
      <motion.p initial={{ opacity: 0, y: 22 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
        我們相信，一只翡翠不是裝飾，而是一段被光、時間與手藝保存下來的秩序。璞衡以克制的金工與嚴選天然 A 貨翡翠，為收藏者製作能長久相伴的高級珠寶。
      </motion.p>
    </section>
  );
}

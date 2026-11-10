import React from "react";
import { motion } from "framer-motion";
import "./BrandStatement.css";

export default function BrandStatement() {
  return (
    <section className="brand-statement section-pad">
      <motion.p initial={{ opacity: 0, y: 22 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
       我們相信，翡翠不只是美麗的飾品，更是一份值得珍惜的天然禮物。青玥嚴選天然 A 貨翡翠，結合細緻的金工設計，呈現翡翠最自然、純粹的美，讓每一件作品都成為獨一無二的存在，每一件珠寶不只是日常的陪伴，更是一份能長久保存、值得收藏的美好。

      </motion.p>
    </section>
  );
}

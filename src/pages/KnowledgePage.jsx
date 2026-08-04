import React from "react";
import { Link } from "react-router-dom";
import SEO from "../components/SEO/SEO.jsx";
import SectionHeading from "../components/SectionHeading/SectionHeading.jsx";
import { articles } from "../data/articles.js";

export default function KnowledgePage() {
  return (
    <section className="page section-pad">
      <SEO title="翡翠知識" description="認識翡翠種水、色澤、保養與收藏判斷。" path="/knowledge" />
      <div className="container">
        <SectionHeading eyebrow="Knowledge" title="收藏之前，先懂得觀看。" />
        <div className="article-grid">
          {articles.map((article) => <Link className="knowledge-card" key={article.slug} to={`/knowledge/${article.slug}`}><span>{article.date} · {article.readingTime}</span><h3>{article.title}</h3><p>{article.excerpt}</p></Link>)}
        </div>
      </div>
    </section>
  );
}

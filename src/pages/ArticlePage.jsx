import React from "react";
import { Link, useParams } from "react-router-dom";
import SEO from "../components/SEO/SEO.jsx";
import { articles } from "../data/articles.js";

export default function ArticlePage() {
  const { slug } = useParams();
  const article = articles.find((item) => item.slug === slug);
  if (!article) return <section className="page section-pad"><div className="container"><h1>找不到文章</h1></div></section>;
  return (
    <article className="page article-page section-pad">
      <SEO title={article.title} description={article.excerpt} path={`/knowledge/${article.slug}`} jsonLd={{ "@context": "https://schema.org", "@type": "Article", headline: article.title, datePublished: article.date }} />
      <div className="reading">
        <Link className="breadcrumb" to="/knowledge">翡翠知識</Link>
        <span>{article.date} · {article.readingTime}</span>
        <h1>{article.title}</h1>
        {article.body.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
      </div>
    </article>
  );
}

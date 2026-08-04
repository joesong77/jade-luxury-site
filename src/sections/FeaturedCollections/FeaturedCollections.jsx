import React from "react";
import { Link } from "react-router-dom";
import { collections } from "../../data/collections.js";
import SectionHeading from "../../components/SectionHeading/SectionHeading.jsx";
import "./FeaturedCollections.css";

export default function FeaturedCollections() {
  return (
    <section className="featured-collections section-pad">
      <div className="container">
        <SectionHeading eyebrow="Collections" title="以玉色分章，以比例留白。">每一個系列都從石材性格出發，而非追逐季節潮流。</SectionHeading>
        <div className="featured-collections__grid">
          {collections.map((collection) => (
            <Link className="collection-card" to={`/collections/${collection.id}`} key={collection.id}>
              <img src={collection.image} alt={collection.name} loading="lazy" width="900" height="1100" />
              <div><p>{collection.englishName}</p><h3>{collection.name}</h3><span>{collection.description}</span></div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

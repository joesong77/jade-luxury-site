import React from "react";
import SectionHeading from "../../components/SectionHeading/SectionHeading.jsx";
import "./JadeDetailSection.css";

const details = ["種", "水", "色", "工", "瑕疵", "證書"];

export default function JadeDetailSection() {
  return (
    <section className="jade-detail section-pad">
      <div className="container">
        <SectionHeading eyebrow="Jade Guide" title="懂得看光，才懂得看玉。">翡翠的價值不是單靠顏色判斷，而是種水、結構、色根、雕工與證書共同構成。</SectionHeading>
        <div className="jade-detail__grid">
          {details.map((item) => <article key={item}><span>{item}</span><p>以自然光與側光檢視，觀察通透度、棉絮、裂紋與表面反光是否穩定。</p></article>)}
        </div>
      </div>
    </section>
  );
}

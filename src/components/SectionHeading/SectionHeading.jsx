import React from "react";
import "./SectionHeading.css";

export default function SectionHeading({ eyebrow, title, children }) {
  return (
    <div className="section-heading">
      {eyebrow && <p>{eyebrow}</p>}
      <h2>{title}</h2>
      {children && <div className="section-heading__copy">{children}</div>}
    </div>
  );
}

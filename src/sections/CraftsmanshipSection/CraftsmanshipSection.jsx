import React from "react";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import useReducedMotion from "../../hooks/useReducedMotion.js";
import "./CraftsmanshipSection.css";

gsap.registerPlugin(ScrollTrigger);

const steps = ["選料", "順紋", "定型", "鑲嵌", "拋光"];

export default function CraftsmanshipSection() {
  const sectionRef = useRef(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion) return undefined;
    const context = gsap.context(() => {
      gsap.from(".craft-step", {
        opacity: 0.24,
        y: 34,
        stagger: 0.18,
        scrollTrigger: { trigger: sectionRef.current, start: "top 62%", end: "bottom 45%", scrub: true }
      });
    }, sectionRef);
    return () => context.revert();
  }, [reducedMotion]);

  return (
    <section className="craftsmanship section-pad" ref={sectionRef}>
      <div className="craftsmanship__media"><img src="https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=1200&q=84" alt="珠寶工藝細節" loading="lazy" /></div>
      <div className="craftsmanship__story">
        <p>Craftsmanship</p>
        <h2>讓玉石保留自己的呼吸。</h2>
        <div className="craftsmanship__steps">
          {steps.map((step, index) => <div className="craft-step" key={step}><span>{String(index + 1).padStart(2, "0")}</span><strong>{step}</strong></div>)}
        </div>
      </div>
    </section>
  );
}

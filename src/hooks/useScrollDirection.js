import { useEffect, useState } from "react";

export default function useScrollDirection(threshold = 10) {
  const [direction, setDirection] = useState("up");
  const [isTop, setIsTop] = useState(true);

  useEffect(() => {
    let lastY = window.scrollY;
    let ticking = false;
    const update = () => {
      const currentY = window.scrollY;
      setIsTop(currentY < 12);
      if (Math.abs(currentY - lastY) > threshold) {
        setDirection(currentY > lastY ? "down" : "up");
        lastY = currentY;
      }
      ticking = false;
    };
    const onScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(update);
        ticking = true;
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [threshold]);

  return { direction, isTop };
}

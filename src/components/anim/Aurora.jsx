import { useEffect, useRef } from "react";
import gsap from "gsap";

export default function Aurora({ className = "" }) {
  const root = useRef(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = gsap.context(() => {
      gsap.utils.toArray(".aurora-b").forEach((el, i) => {
        gsap.to(el, {
          x: gsap.utils.random(-120, 120),
          y: gsap.utils.random(-80, 80),
          scale: gsap.utils.random(0.85, 1.25),
          duration: gsap.utils.random(6, 10),
          ease: "sine.inOut",
          repeat: -1,
          yoyo: true,
          delay: i * 0.4,
        });
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={root} className={`aurora ${className}`} aria-hidden="true">
      <i className="aurora-b b1" />
      <i className="aurora-b b2" />
      <i className="aurora-b b3" />
    </div>
  );
}

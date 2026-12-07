import { useRef } from "react";
import { motion, useSpring } from "framer-motion";

export default function SpotlightCard({ children, className = "", tilt = true, color = "rgba(242,107,29,0.22)", ...rest }) {
  const ref = useRef(null);
  const rx = useSpring(0, { stiffness: 200, damping: 20 });
  const ry = useSpring(0, { stiffness: 200, damping: 20 });

  const onMove = (e) => {
    const r = ref.current.getBoundingClientRect();
    const x = e.clientX - r.left;
    const y = e.clientY - r.top;
    ref.current.style.setProperty("--mx", `${x}px`);
    ref.current.style.setProperty("--my", `${y}px`);
    if (tilt) {
      ry.set((x / r.width - 0.5) * 10);
      rx.set(-(y / r.height - 0.5) * 10);
    }
  };
  const onLeave = () => { rx.set(0); ry.set(0); };

  return (
    <motion.div
      ref={ref}
      className={`spot ${className}`}
      style={{ rotateX: rx, rotateY: ry, transformPerspective: 900, "--spot": color }}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      whileHover={{ y: -6 }}
      transition={{ type: "spring", stiffness: 300, damping: 22 }}
      {...rest}
    >
      {children}
    </motion.div>
  );
}

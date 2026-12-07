import { useRef } from "react";
import { motion, useSpring } from "framer-motion";

export default function Magnet({ children, strength = 0.35, className = "" }) {
  const ref = useRef(null);
  const x = useSpring(0, { stiffness: 220, damping: 15, mass: 0.4 });
  const y = useSpring(0, { stiffness: 220, damping: 15, mass: 0.4 });

  const move = (e) => {
    const r = ref.current.getBoundingClientRect();
    x.set((e.clientX - (r.left + r.width / 2)) * strength);
    y.set((e.clientY - (r.top + r.height / 2)) * strength);
  };
  const leave = () => { x.set(0); y.set(0); };

  return (
    <motion.span ref={ref} className={`magnet ${className}`} style={{ x, y }} onMouseMove={move} onMouseLeave={leave}>
      {children}
    </motion.span>
  );
}

import { motion } from "framer-motion";

const dirs = { up: { y: 40 }, down: { y: -40 }, left: { x: -60 }, right: { x: 60 }, none: {} };

export default function Reveal({ children, dir = "up", delay = 0, duration = 0.7, blur = true, className = "", as = "div", ...rest }) {
  const Comp = motion[as] || motion.div;
  return (
    <Comp
      className={className}
      initial={{ opacity: 0, filter: blur ? "blur(10px)" : "blur(0px)", ...dirs[dir] }}
      whileInView={{ opacity: 1, filter: "blur(0px)", x: 0, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration, delay, ease: [0.22, 1, 0.36, 1] }}
      {...rest}
    >
      {children}
    </Comp>
  );
}

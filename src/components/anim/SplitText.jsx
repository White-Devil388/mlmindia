import { motion } from "framer-motion";

const word = {
  hidden: { y: "110%", rotate: 6, opacity: 0 },
  show: { y: "0%", rotate: 0, opacity: 1, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
};

export default function SplitText({ text, className = "", wordClass = "", delay = 0, stagger = 0.06, as = "span", once = true }) {
  const Comp = motion[as] || motion.span;
  return (
    <Comp
      className={className}
      aria-label={text}
      initial="hidden"
      whileInView="show"
      viewport={{ once, margin: "-60px" }}
      variants={{ hidden: {}, show: { transition: { staggerChildren: stagger, delayChildren: delay } } }}
    >
      {String(text).split(" ").map((w, i) => (
        <span className="stx-w" key={i} aria-hidden="true">
          <motion.span className={`stx-i ${wordClass}`} variants={word}>{w}</motion.span>
          {"\u00a0"}
        </span>
      ))}
    </Comp>
  );
}

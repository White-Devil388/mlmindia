import { motion } from "framer-motion";
import Reveal from "./anim/Reveal.jsx";

export default function Section({ id, title, sub, alt, dark, children }) {
  return (
    <section id={id} className={`section ${alt ? "alt" : ""} ${dark ? "dark" : ""}`}>
      <div className="container">
        {title && (
          <div className="sec-head">
            <Reveal><h2>{title}</h2></Reveal>
            <motion.i
              className="sec-bar"
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            />
            {sub && <Reveal delay={0.15}><p>{sub}</p></Reveal>}
          </div>
        )}
        {children}
      </div>
    </section>
  );
}

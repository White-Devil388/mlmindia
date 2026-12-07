import { useState, useEffect, useRef, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Section from "./Section.jsx";
import SpotlightCard from "./anim/SpotlightCard.jsx";
import usePagination from "../hooks/usePagination.js";
import { testimonials } from "../data/content.js";

export default function Testimonials() {
  const { page: p, totalPages: pages, currentItems, goTo: setP, next } = usePagination(testimonials, 3);
  const [paused, setPaused] = useState(false);
  const timerRef = useRef(null);

  const onEnter = useCallback(() => setPaused(true), []);
  const onLeave = useCallback(() => setPaused(false), []);

  useEffect(() => {
    if (paused) return;
    timerRef.current = setInterval(next, 6000);
    return () => clearInterval(timerRef.current);
  }, [paused, next]);

  return (
    <Section alt title={<>Loved by Teams <span>Worldwide</span></>}>
      <div onMouseEnter={onEnter} onMouseLeave={onLeave}>
        <AnimatePresence mode="wait">
          <motion.div
            key={p}
            className="grid g3"
            initial={{ opacity: 0, x: 80 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -80 }}
            transition={{ duration: 0.45, ease: "easeOut" }}
          >
            {currentItems.map((t, i) => (
              <SpotlightCard className="card" key={`${p}-${i}`}>
                <div className="quote">“</div>
                <div className="stars">★★★★★</div>
                <p style={{ marginTop: 10 }}>{t.text}</p>
                <div className="who">
                  <div className="avatar">{t.name[0]}</div>
                  <div><b>{t.name}</b><br /><small>{t.role}</small></div>
                </div>
              </SpotlightCard>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
      <div className="pager">
        {Array.from({ length: pages }).map((_, i) => (
          <motion.button key={i} className={i === p ? "on" : ""} onClick={() => setP(i)} whileHover={{ scale: 1.12 }} whileTap={{ scale: 0.9 }}>
            {i + 1}
          </motion.button>
        ))}
      </div>
    </Section>
  );
}

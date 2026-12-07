import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Section from "./Section.jsx";
import { Stagger, StaggerItem } from "./anim/Stagger.jsx";
import { useSiteConfig } from "../data/siteConfig.js";

export default function Faq() {
  const [open, setOpen] = useState(0);
  const { faqs } = useSiteConfig();
  return (
    <Section id="faq" title={<>Frequently Asked <span>Questions</span></>}>
      <Stagger className="faq" gap={0.07}>
        {faqs.map((f, i) => (
          <StaggerItem className="faq-item" key={f.q}>
            <button className="faq-q" onClick={() => setOpen(open === i ? -1 : i)}>
              {f.q}
              <motion.span animate={{ rotate: open === i ? 45 : 0 }} transition={{ type: "spring", stiffness: 300, damping: 20 }}>+</motion.span>
            </button>
            <AnimatePresence initial={false}>
              {open === i && (
                <motion.div
                  key="a"
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3, ease: "easeInOut" }}
                  style={{ overflow: "hidden" }}
                >
                  <div className="faq-a">{f.a}</div>
                </motion.div>
              )}
            </AnimatePresence>
          </StaggerItem>
        ))}
      </Stagger>
    </Section>
  );
}

import { useState } from "react";
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from "framer-motion";
import { navLinks } from "../data/content.js";
import { openDemoModal } from "./DemoModal.jsx";
import Magnet from "./anim/Magnet.jsx";

export default function Navbar({ page, onNavigate }) {
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setHidden(y > prev && y > 160 && !open);
    setScrolled(y > 20);
  });

  const handleLink = (e, l) => {
    if (l.label === "Services") {
      e.preventDefault();
      setOpen(false);
      onNavigate("services");
      return;
    }
    if (l.label === "Live Demo") {
      e.preventDefault();
      setOpen(false);
      onNavigate("demo");
      return;
    }
    if (l.label === "Pricing") {
      e.preventDefault();
      setOpen(false);
      onNavigate("pricing");
      return;
    }
    if (page !== "home") {
      e.preventDefault();
      setOpen(false);
      onNavigate("home", l.href);
      return;
    }
    setOpen(false);
  };

  return (
    <motion.header
      className={`nav ${scrolled ? "scrolled" : ""}`}
      initial={{ y: "-100%" }}
      animate={{ y: hidden ? "-100%" : "0%" }}
      transition={{ duration: 0.35, ease: "easeInOut" }}
    >
      <nav className="container nav-in" aria-label="Main Navigation">
        <a href="#home" onClick={(e) => handleLink(e, { label: "Home", href: "#home" })}>
          <motion.img src="/logo.png" alt="MLM INDIA - Best MLM Software Company in India" whileHover={{ scale: 1.06, rotate: -2 }} transition={{ type: "spring", stiffness: 300 }} />
        </a>

        <ul className="d-links">
          {navLinks.map((l) => (
            <li key={l.label}>
              <a
                href={l.href}
                className={(l.label === "Services" && page === "services") || (l.label === "Live Demo" && page === "demo") || (l.label === "Pricing" && page === "pricing") ? "nav-active" : ""}
                onClick={(e) => handleLink(e, l)}
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="nav-right">
          <Magnet>
            <button type="button" className="btn btn-primary btn-sm" onClick={() => openDemoModal("Free MLM Software Demo")}>
              Get Free Demo
            </button>
          </Magnet>
          <motion.button className="burger" onClick={() => setOpen(!open)} aria-label="Menu" animate={{ rotate: open ? 90 : 0 }}>
            {open ? "✕" : "☰"}
          </motion.button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.ul
            className="m-menu"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            {navLinks.map((l, i) => (
              <motion.li key={l.label} initial={{ x: -20, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: 0.05 * i }}>
                <a href={l.href} onClick={(e) => handleLink(e, l)}>{l.label}</a>
              </motion.li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </motion.header>
  );
}

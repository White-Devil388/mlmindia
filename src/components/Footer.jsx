import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaWhatsapp } from "react-icons/fa";
import Reveal from "./anim/Reveal.jsx";
import Marquee from "./anim/Marquee.jsx";
import { Stagger, StaggerItem } from "./anim/Stagger.jsx";
import { footerCols, marqueeWords } from "../data/content.js";
import { useSiteConfig } from "../data/siteConfig.js";
import { saveLead } from "../utils/demoActions.js";

export function Footer({ onNavigate }) {
  const [sent, setSent] = useState(false);
  const { site, cities } = useSiteConfig();
  const submit = (e) => {
    e.preventDefault();
    const form = e.target;
    saveLead({
      id: Date.now(),
      name: form[0]?.value || "Visitor",
      email: form[1]?.value || "",
      phone: form[2]?.value || "",
      message: form[3]?.value || "",
      date: new Date().toLocaleDateString("en-IN"),
      status: "New",
    });
    setSent(true);
    form.reset();
  };
  return (
    <footer id="contact" className="footer">
      <motion.div
        className="flag-bar"
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.2, ease: "easeOut" }}
        style={{ position: "absolute", top: 0, left: 0, right: 0 }}
      />

      <Marquee speed={45} className="big-mq">
        {marqueeWords.map((w) => <span key={w}>{w}</span>)}
      </Marquee>

      <div className="container">
        <div className="f-top">
          <Reveal dir="left">
            <img src="/logo.png" alt="MLM INDIA" style={{ height: 56, background: "#fff", padding: 6, borderRadius: 10 }} />
            <p style={{ margin: "16px 0" }}>{site.tagline}. Binary, Matrix, Unilevel, Board and Custom MLM solutions.</p>
            <p className="f-contact-line">✉️ <a href={`mailto:${site.email}`}>{site.email}</a></p>
            {site.phones.map((ph) => (
              <p className="f-contact-line" key={ph}>📞 <a href={`tel:${ph.replace(/\s+/g, "")}`}>{ph}</a></p>
            ))}
            <p className="f-contact-line">🌐 <a href={site.website} target="_blank" rel="noreferrer">{site.website}</a></p>
            <p style={{ marginTop: 14 }}><b style={{ color: "#fff" }}>Serving:</b> {cities.join(" · ")}</p>
          </Reveal>

          <Reveal dir="right">
            <form className="f-form" onSubmit={submit}>
              <h3 style={{ color: "#fff" }}>Get in Touch</h3>
              <input required placeholder="Name" />
              <input required type="email" placeholder="Email" />
              <input
                type="tel"
                inputMode="numeric"
                maxLength={16}
                pattern="[0-9+\-\s]{7,16}"
                title="Only numbers are allowed"
                placeholder="Phone"
                onInput={(e) => { e.target.value = e.target.value.replace(/[^0-9+\-\s]/g, ""); }}
              />
              <textarea rows="3" placeholder="Message" />
              <button className="btn btn-primary" type="submit">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span
                    key={sent ? "ok" : "go"}
                    initial={{ y: 14, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: -14, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    {sent ? "✔ Thank you!" : "Submit"}
                  </motion.span>
                </AnimatePresence>
              </button>
            </form>
          </Reveal>
        </div>

        <Stagger className="f-cols" gap={0.1}>
          {Object.entries(footerCols).map(([h, items]) => {
            const routeMap = {
              "About Us": { page: "home", href: "/" },
              "Contact Us": { page: "contact", href: "/contact" },
              Careers: { page: "contact", href: "/contact" },
              "Privacy Policy": { page: "contact", href: "/contact" },
              "Terms & Conditions": { page: "contact", href: "/contact" },
              "MLM Software": { page: "services", href: "/services" },
              "MLM Consulting": { page: "services", href: "/services" },
              "MLM Website Development": { page: "services", href: "/services" },
              "MLM App Development": { page: "services", href: "/services" },
              "Binary MLM": { page: "plans", href: "/mlm-plans" },
              "Matrix MLM": { page: "plans", href: "/mlm-plans" },
              "Unilevel MLM": { page: "plans", href: "/mlm-plans" },
              "Board MLM": { page: "plans", href: "/mlm-plans" },
              "Investment MLM": { page: "plans", href: "/mlm-plans" },
              Demo: { page: "demo", href: "/live-demo" },
              Blog: { page: "blog", href: "/blog" },
              FAQ: { page: "faq", href: "/faq" },
              "Add-Ons": { page: "pricing", href: "/pricing" },
            };
            return (
              <StaggerItem key={h}>
                <nav aria-label={h}>
                  <h4>{h}</h4>
                  <ul>
                    {items.map((i) => {
                      const target = routeMap[i] || { page: "home", href: "/" };
                      return (
                        <li key={i}>
                          <a
                            href={target.href}
                            onClick={(e) => {
                              if (onNavigate) {
                                e.preventDefault();
                                onNavigate(target.page);
                              }
                            }}
                          >
                            {i}
                          </a>
                        </li>
                      );
                    })}
                  </ul>
                </nav>
              </StaggerItem>
            );
          })}
        </Stagger>

        <div className="f-offices">
          <h4>Our Offices</h4>
          <div className="f-office-grid">
            {site.offices.map((addr) => (
              <div className="f-office-card" key={addr}>
                <span>📍</span>
                <p>{addr}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="f-bottom">© {new Date().getFullYear()} MLM INDIA. All Rights Reserved.</div>
      </div>
    </footer>
  );
}

export function FloatingChat() {
  const { site } = useSiteConfig();
  return (
    <motion.a
      className="chat"
      href={`https://wa.me/${site.whatsapp}`}
      target="_blank"
      rel="noreferrer"
      aria-label="WhatsApp"
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      transition={{ delay: 2.5, type: "spring", stiffness: 260, damping: 15 }}
      whileHover={{ scale: 1.12, rotate: 8 }}
      whileTap={{ scale: 0.92 }}
    >
      <FaWhatsapp />
    </motion.a>
  );
}

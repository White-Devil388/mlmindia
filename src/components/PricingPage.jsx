import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaArrowLeft, FaCheckCircle, FaPhoneAlt, FaArrowRight } from "react-icons/fa";
import Reveal from "./anim/Reveal.jsx";
import Magnet from "./anim/Magnet.jsx";
import Breadcrumb from "./Breadcrumb.jsx";
import { pricingFaqs } from "../data/content.js";
import { useSiteConfig } from "../data/siteConfig.js";
import { openDemoModal } from "../utils/demoActions.js";

export default function PricingPage({ onGoHome }) {
  const [openFaq, setOpenFaq] = useState(0);
  const { pricingPlans, site } = useSiteConfig();

  return (
    <div className="pricing-page">
      <section className="svc-hero">
        <div className="container">
          <button type="button" className="svc-back" onClick={() => onGoHome("#home")}>
            <FaArrowLeft /> Back to Home
          </button>
          <Breadcrumb current="Pricing" onGoHome={onGoHome} />
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="sr-only">MLM Software </span>Pricing Plans
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15, duration: 0.6 }}
          >
            Pick a plan that fits your needs today — every plan scales with you as you grow.
          </motion.p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2 className="sr-only">MLM Software Pricing Packages in India</h2>
          <div className="grid g3 pricing-grid">
            {pricingPlans.map((p, idx) => (
              <motion.div
                key={p.id}
                className={`price-card ${p.featured ? "featured" : ""}`}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ delay: (idx % 3) * 0.07, duration: 0.45 }}
              >
                {p.popular && <span className="price-badge">{p.popular}</span>}

                <div className="price-head">
                  <h3>{p.name}</h3>
                  <p>{p.sub}</p>
                  <div className="price-val">{p.price}</div>
                </div>

                <ul className="check price-list">
                  {p.features.map((f) => (
                    <li key={f}><FaCheckCircle />{f}</li>
                  ))}
                </ul>

                <div className="price-foot">
                  <button
                    type="button"
                    className={`btn ${p.featured ? "btn-primary" : "btn-outline"} price-btn`}
                    onClick={() => openDemoModal(`${p.name} (${p.price})`)}
                  >
                    Get Started <FaArrowRight style={{ fontSize: "0.78rem" }} />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>

          <Reveal>
            <div className="demo-cta-box" style={{ marginTop: 56 }}>
              <div>
                <h3>Need Something<br /><span className="accent">More Custom?</span></h3>
                <p>
                  Tell us about your compensation rules, distributor volume, integrations and mobile app requirements — we will prepare a custom plan and timeline for your business.
                </p>
                <div className="demo-cta-badges">
                  <span><FaCheckCircle /> Custom Compensation Plans</span>
                  <span><FaCheckCircle /> Scalable Solutions</span>
                  <span><FaCheckCircle /> Dedicated Support</span>
                </div>
              </div>
              <div className="demo-cta-actions">
                <Magnet>
                  <button type="button" className="btn btn-primary" style={{ width: "100%", justifyContent: "center" }} onClick={() => openDemoModal("Custom Plan · Talk to Sales")}>
                    Talk to Sales <FaArrowRight style={{ fontSize: "0.8rem" }} />
                  </button>
                </Magnet>
                <a href={`tel:${site.phone}`} className="btn btn-outline" style={{ justifyContent: "center" }}>
                  <FaPhoneAlt style={{ fontSize: "0.82rem" }} /> Call Us
                </a>
                <small className="price-cta-note">Quick Response · Free Demo · Custom Quote</small>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section alt">
        <div className="container">
          <div className="sec-head">
            <Reveal>
              <small className="price-faq-kicker">QUESTIONS?</small>
              <h2>Pricing <span>FAQs</span></h2>
            </Reveal>
          </div>

          <div className="faq">
            {pricingFaqs.map((f, i) => (
              <div className="faq-item" key={f.q}>
                <button className="faq-q" onClick={() => setOpenFaq(openFaq === i ? -1 : i)}>
                  {f.q}
                  <motion.span animate={{ rotate: openFaq === i ? 45 : 0 }} transition={{ type: "spring", stiffness: 300, damping: 20 }}>+</motion.span>
                </button>
                <AnimatePresence initial={false}>
                  {openFaq === i && (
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
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

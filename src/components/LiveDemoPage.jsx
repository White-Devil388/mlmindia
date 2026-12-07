import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import {
  FaArrowLeft, FaCopy, FaCheck, FaExternalLinkAlt,
  FaUserShield, FaUser, FaCheckCircle, FaWhatsapp,
} from "react-icons/fa";
import Reveal from "./anim/Reveal.jsx";
import Magnet from "./anim/Magnet.jsx";
import Breadcrumb from "./Breadcrumb.jsx";
import { openDemoModal } from "../utils/demoActions.js";
import useInfiniteScroll from "../hooks/useInfiniteScroll.js";
import { liveDemos, site } from "../data/content.js";

function CredRow({ label, value }) {
  const [copied, setCopied] = useState(false);

  const copy = () => {
    navigator.clipboard?.writeText(value);
    setCopied(true);
    setTimeout(() => setCopied(false), 1400);
  };

  return (
    <div className="demo-cred-row">
      <div>
        <small>{label}</small>
        <span>{value}</span>
      </div>
      <button type="button" className="demo-copy-btn" onClick={copy} title={`Copy ${label}`}>
        {copied ? <FaCheck style={{ color: "var(--green)" }} /> : <FaCopy />}
      </button>
    </div>
  );
}

export default function LiveDemoPage({ onGoHome }) {
  const [cat, setCat] = useState("All");
  const categories = ["All", "Binary", "Matrix", "Unilevel", "Repurchase", "Board", "Investment"];
  const filtered = useMemo(
    () => (cat === "All" ? liveDemos : liveDemos.filter((d) => d.category === cat)),
    [cat]
  );
  const { visibleItems: list, hasMore, loadMore, sentinelRef } = useInfiniteScroll(filtered, 6);

  return (
    <div className="demo-page">
      <section className="svc-hero">
        <div className="container">
          <button type="button" className="svc-back" onClick={() => onGoHome("#home")}>
            <FaArrowLeft /> Back to Home
          </button>
          <Breadcrumb current="Live Demo" onGoHome={onGoHome} />
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="sr-only">MLM Software </span>Live Demo
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15, duration: 0.6 }}
          >
            Explore our live MLM software demos with Admin Panel and User Panel access across every compensation plan.
          </motion.p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="sec-head">
            <Reveal>
              <p className="demo-kicker">Thankyou for Showing Interest.</p>
              <small className="demo-sub-kicker">Connect with us for the Demo!</small>
              <h2 style={{ marginTop: 12 }}>
                Looking for Smart MLM Software &amp; Powerful <span>Network Marketing Solutions?</span>
              </h2>
            </Reveal>
            <Reveal delay={0.12}>
              <p>Test our admin and member portals across Binary, Matrix, Unilevel, Repurchase, Investment and Custom MLM plans.</p>
            </Reveal>
          </div>

          <div className="demo-filters">
            {categories.map((c) => (
              <button
                key={c}
                type="button"
                className={cat === c ? "on" : ""}
                onClick={() => setCat(c)}
              >
                {c}
              </button>
            ))}
          </div>

          <div className="grid g3 demo-grid">
            {list.map((d, idx) => (
              <motion.div
                key={d.id}
                className="demo-card"
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ delay: (idx % 3) * 0.06, duration: 0.45 }}
              >
                <div className="demo-thumb">
                  <img src={d.img} alt={d.title} loading="lazy" />
                  <span className="demo-cat-tag">{d.category}</span>
                  <h3 className="demo-thumb-title">{d.title}</h3>
                </div>

                <div className="demo-panels">
                  <div className="demo-panel-box">
                    <div className="demo-panel-head">
                      <span><FaUserShield /> Admin Panel</span>
                      <button type="button" className="demo-open-link demo-open-btn" onClick={() => openDemoModal(`${d.title} (Admin Panel)`)}>
                        Open <FaExternalLinkAlt />
                      </button>
                    </div>
                    <CredRow label="Username" value={d.adminUser} />
                    <CredRow label="Password" value={d.adminPass} />
                  </div>

                  <div className="demo-panel-box">
                    <div className="demo-panel-head">
                      <span><FaUser /> User Panel</span>
                      <button type="button" className="demo-open-link demo-open-btn" onClick={() => openDemoModal(`${d.title} (User Panel)`)}>
                        Open <FaExternalLinkAlt />
                      </button>
                    </div>
                    <CredRow label="Username" value={d.userUser} />
                    <CredRow label="Password" value={d.userPass} />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {hasMore && (
            <div ref={sentinelRef} style={{ textAlign: "center", marginTop: 32 }}>
              <button type="button" className="btn btn-outline" onClick={loadMore}>
                Load More Demos ({filtered.length - list.length} remaining)
              </button>
            </div>
          )}

          <Reveal>
            <div className="demo-cta-box">
              <div>
                <h3>Ready to Grow Your <span className="accent">MLM Business?</span></h3>
                <p>Get a personalized live walkthrough tailored to your exact compensation plan, payout rules and branding.</p>
                <div className="demo-cta-badges">
                  <span><FaCheckCircle /> 100% Customizable</span>
                  <span><FaCheckCircle /> Free Consultation</span>
                  <span><FaCheckCircle /> 24×7 Support</span>
                </div>
              </div>
              <div className="demo-cta-actions">
                <Magnet>
                  <button type="button" className="btn btn-primary" style={{ width: "100%", justifyContent: "center" }} onClick={() => openDemoModal("Custom MLM Demo")}>
                    Request Custom Demo
                  </button>
                </Magnet>
                <a
                  href={`https://wa.me/${site.whatsapp}`}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-wa"
                >
                  <FaWhatsapp /> WhatsApp Us
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaTimes } from "react-icons/fa";
import Section from "./Section.jsx";
import SpotlightCard from "./anim/SpotlightCard.jsx";
import { Stagger, StaggerItem } from "./anim/Stagger.jsx";
import { openDemoModal } from "../utils/demoActions.js";
import { posts } from "../data/content.js";

const articleBodies = {
  "How to Choose the Right MLM Plan":
    "Choosing the right compensation plan depends on your product margin, target audience, and payout frequency. Binary plans work great for fast team building, Unilevel suits retail-heavy networks, and Generation or Repurchase plans reward long-term leadership and monthly product volume.",
  "Binary vs Matrix: Which Is Better?":
    "A Binary plan uses two legs (Left & Right) with pair matching and spillover, making it easy to explain and fast to scale. A Matrix plan (such as 3×3 or 5×7) enforces fixed width and depth, giving predictable payout caps and balanced downline growth.",
  "Why Your MLM Business Needs an App":
    "Over 80% of Indian direct sellers manage their network from smartphones. A dedicated Android & iOS MLM app boosts daily active engagement with instant commission alerts, live genealogy tree views, E-Wallet withdrawals, and one-tap referral sharing.",
};

export default function Blog() {
  const [active, setActive] = useState(null);

  useEffect(() => {
    if (!active) return;
    const onKey = (e) => {
      if (e.key === "Escape") setActive(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [active]);

  return (
    <Section id="blog" title={<>Latest <span>Blog Posts</span></>}>
      <Stagger className="grid g3">
        {posts.map((p) => (
          <StaggerItem key={p.title}>
            <SpotlightCard as="article" className="card">
              <div className="ph blog-thumb" style={{ minHeight: 170, marginBottom: 14 }}>
                <img src={p.img} alt={`${p.title} - MLM INDIA`} loading="lazy" decoding="async" />
              </div>
              <small style={{ color: "var(--muted)" }}>{p.date}</small>
              <h3>{p.title}</h3>
              <button type="button" className="link plan-btn" onClick={() => setActive(p)}>
                Read More →
              </button>
            </SpotlightCard>
          </StaggerItem>
        ))}
      </Stagger>

      <AnimatePresence>
        {active && (
          <motion.div
            className="plan-modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActive(null)}
          >
            <motion.div
              className="demo-popup"
              role="dialog"
              aria-modal="true"
              initial={{ opacity: 0, scale: 0.92, y: 24 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 16 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="plan-modal-head">
                <div>
                  <h3>{active.title}</h3>
                  <small>{active.date}</small>
                </div>
                <button type="button" className="plan-modal-close" onClick={() => setActive(null)} aria-label="Close">
                  <FaTimes />
                </button>
              </div>
              <div className="plan-modal-body">
                <img src={active.img} alt={active.title} style={{ width: "100%", borderRadius: 12, maxHeight: 220, objectFit: "cover" }} />
                <p className="plan-modal-desc">
                  {articleBodies[active.title] || "Full article coming soon from MLM INDIA experts."}
                </p>
              </div>
              <div className="plan-modal-foot">
                <button type="button" className="btn btn-outline btn-sm" onClick={() => setActive(null)}>
                  Close
                </button>
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={() => {
                    const t = active.title;
                    setActive(null);
                    openDemoModal(`Article Enquiry: ${t}`);
                  }}
                >
                  Talk to an Expert
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </Section>
  );
}

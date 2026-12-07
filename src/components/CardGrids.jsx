import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FaCogs, FaChartLine, FaMobileAlt, FaCheck, FaCheckCircle, FaTimes,
  FaCodeBranch, FaSitemap, FaLayerGroup, FaThLarge,
  FaTrophy, FaProjectDiagram, FaStream, FaCoins, FaRedo,
} from "react-icons/fa";
import Section from "./Section.jsx";
import Reveal from "./anim/Reveal.jsx";
import Magnet from "./anim/Magnet.jsx";
import SpotlightCard from "./anim/SpotlightCard.jsx";
import { Stagger, StaggerItem } from "./anim/Stagger.jsx";
import PlanDiagram from "./PlanDiagram.jsx";
import { openDemoModal } from "../utils/demoActions.js";
import usePagination from "../hooks/usePagination.js";
import { planCards, services, addOns } from "../data/content.js";

export function CtaBanner() {
  return (
    <Section>
      <Reveal>
        <div className="banner anim">
          <div>
            <h2>Simplify MLM Management with <span className="accent">MLM INDIA</span></h2>
            <p>Automate genealogy, payouts, wallets and reports from one platform.</p>
          </div>
          <Magnet>
            <button type="button" className="btn btn-primary" onClick={() => openDemoModal("MLM Software Free Demo")}>
              Book a Free Demo
            </button>
          </Magnet>
        </div>
      </Reveal>
    </Section>
  );
}

const planIcons = {
  binary: FaCodeBranch,
  unilevel: FaSitemap,
  generation: FaLayerGroup,
  matrix: FaThLarge,
  board: FaTrophy,
  hybrid: FaProjectDiagram,
  monoline: FaStream,
  investment: FaCoins,
  repurchase: FaRedo,
};

export function PlanCards() {
  const [selected, setSelected] = useState(null);
  const openPlan = useCallback((p) => setSelected(p), []);
  const closePlan = useCallback(() => setSelected(null), []);
  const requestPlanDemo = useCallback(() => {
    if (!selected) return;
    const name = selected.title;
    setSelected(null);
    openDemoModal(name);
  }, [selected]);

  useEffect(() => {
    if (!selected) return;
    const onKey = (e) => {
      if (e.key === "Escape") closePlan();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [selected, closePlan]);

  const SelectedIcon = selected ? planIcons[selected.type] || FaProjectDiagram : null;

  return (
    <Section alt title={<>MLM Software for Every <span>Compensation Plan Type</span></>}>
      <Stagger className="grid g3" gap={0.07}>
        {planCards.map((c) => {
          const Icon = planIcons[c.type] || FaProjectDiagram;
          return (
            <StaggerItem key={c.title}>
              <SpotlightCard className="card plan-card">
                <div className="plan-vis">
                  <span className="plan-ico"><Icon /></span>
                  <PlanDiagram type={c.type} />
                </div>
                <h3>{c.title}</h3>
                <p>{c.text}</p>
                <button type="button" className="link plan-link plan-btn" onClick={() => openPlan(c)}>
                  View Details →
                </button>
              </SpotlightCard>
            </StaggerItem>
          );
        })}
      </Stagger>

      <AnimatePresence>
        {selected && (
          <motion.div
            className="plan-modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
          >
            <motion.div
              className="plan-modal"
              role="dialog"
              aria-modal="true"
              aria-labelledby="plan-modal-title"
              initial={{ opacity: 0, scale: 0.92, y: 24 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 16 }}
              transition={{ type: "spring", stiffness: 280, damping: 24 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="plan-modal-head">
                <div className="plan-modal-title-wrap">
                  <span className="plan-modal-ico">{SelectedIcon && <SelectedIcon />}</span>
                  <div>
                    <h3 id="plan-modal-title">{selected.title}</h3>
                    <small>{selected.tagline}</small>
                  </div>
                </div>
                <button type="button" className="plan-modal-close" onClick={() => setSelected(null)} aria-label="Close">
                  <FaTimes />
                </button>
              </div>

              <div className="plan-modal-body">
                <div className="plan-modal-grid">
                  <div className="plan-vis plan-modal-vis">
                    <PlanDiagram type={selected.type} />
                  </div>
                  <div>
                    <p className="plan-modal-desc">{selected.text}</p>
                    <div className="plan-best-box">
                      <b>Best For:</b> {selected.bestFor}
                    </div>
                  </div>
                </div>

                <div className="plan-modal-sec">
                  <h4>How {selected.title} Works</h4>
                  <ul className="check">
                    {selected.howItWorks?.map((point) => (
                      <li key={point}><FaCheckCircle />{point}</li>
                    ))}
                  </ul>
                </div>

                <div className="plan-modal-sec">
                  <h4>Included Software Features</h4>
                  <div className="chips">
                    {selected.keyFeatures?.map((feat) => (
                      <span key={feat}>{feat}</span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="plan-modal-foot">
                <button type="button" className="btn btn-outline btn-sm" onClick={closePlan}>
                  Close
                </button>
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={requestPlanDemo}
                >
                  Request {selected.title} Demo
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </Section>
  );
}

export function Services({ onOpenServices }) {
  return (
    <Section id="services" title={<>MLM <span>Services</span></>} sub="Complete technology and consulting solutions from MLM INDIA for direct selling companies.">
      <Stagger className="grid g3">
        {services.map((s) => (
          <StaggerItem key={s.title}>
            <SpotlightCard className="card">
              <div className="svc-card-thumb">
                <img src={s.img} alt={s.title} loading="lazy" decoding="async" />
                <span className="svc-tag">{s.tag}</span>
              </div>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
              <button type="button" className="link plan-btn" onClick={() => onOpenServices?.()}>
                Learn More →
              </button>
            </SpotlightCard>
          </StaggerItem>
        ))}
      </Stagger>
    </Section>
  );
}

const wrap = { hidden: {}, show: { transition: { staggerChildren: 0.06 } }, exit: { opacity: 0, transition: { duration: 0.2 } } };
const cell = { hidden: { opacity: 0, y: 24, scale: 0.95 }, show: { opacity: 1, y: 0, scale: 1 } };

export function AddOns() {
  const { page: p, totalPages: pages, currentItems: slice, goTo: setP } = usePagination(addOns, 8);
  return (
    <Section id="addons" alt title={<>Popular MLM Software <span>Add-Ons</span></>}>
      <AnimatePresence mode="wait">
        <motion.div key={p} className="grid g4" variants={wrap} initial="hidden" animate="show" exit="exit">
          {slice.map((a) => (
            <motion.div key={a} variants={cell}>
              <SpotlightCard className="card">
                <h3>{a}</h3>
                <p>Extend your MLM platform with {a.toLowerCase()}.</p>
              </SpotlightCard>
            </motion.div>
          ))}
        </motion.div>
      </AnimatePresence>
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

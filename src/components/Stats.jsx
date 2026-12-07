import { motion } from "framer-motion";
import Section from "./Section.jsx";
import Reveal from "./anim/Reveal.jsx";
import Magnet from "./anim/Magnet.jsx";
import CountUp from "./anim/CountUp.jsx";
import Parallax from "./anim/Parallax.jsx";
import { Stagger, StaggerItem } from "./anim/Stagger.jsx";
import { useSiteConfig } from "../data/siteConfig.js";
import { openDemoModal } from "../utils/demoActions.js";

export function Stats() {
  const { stats, rating } = useSiteConfig();
  return (
    <Section alt>
      <Stagger className="stats">
        {stats.map((s) => (
          <StaggerItem className="stat" key={s.label} whileHover={{ y: -6 }}>
            <b><CountUp to={s.value} suffix={s.suffix} /></b>
            {s.label}
          </StaggerItem>
        ))}
        <StaggerItem className="stat rate" whileHover={{ y: -6 }}>
          <b><CountUp to={rating.value} decimals={1} />/{rating.outOf}</b>
          Average Client Rating
        </StaggerItem>
      </Stagger>
    </Section>
  );
}

export function DemoBanner() {
  return (
    <Section dark>
      <div className="split">
        <Reveal dir="left">
          <h2 style={{ fontSize: "2rem" }}>Try Our Free <span className="accent">MLM Software Demo</span></h2>
          <p style={{ color: "#b9bdc9", margin: "14px 0 22px" }}>
            See genealogy, wallet, payouts and reports live, with your own plan.
          </p>
          <Magnet>
            <button type="button" className="btn btn-primary" onClick={() => openDemoModal("Live MLM Software Demo")}>
              Get Live Demo
            </button>
          </Magnet>
        </Reveal>

        <Reveal dir="right">
          <Parallax speed={20}>
            <div className="laptop">
              <div className="lap-screen">
                <div className="lap-top"><i /><i /><i /></div>
                <div className="lap-chart">
                  <svg viewBox="0 0 300 140" preserveAspectRatio="none">
                    <defs>
                      <linearGradient id="lapGrad" x1="0" x2="0" y1="0" y2="1">
                        <stop offset="0" stopColor="#F26B1D" stopOpacity="0.35" />
                        <stop offset="1" stopColor="#F26B1D" stopOpacity="0" />
                      </linearGradient>
                    </defs>
                    <motion.path
                      d="M0 120 C40 100 60 110 90 80 S150 60 180 50 S250 20 300 10 L300 140 L0 140 Z"
                      fill="url(#lapGrad)"
                      initial={{ opacity: 0 }}
                      whileInView={{ opacity: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: 1.2, duration: 0.8 }}
                    />
                    <motion.path
                      d="M0 120 C40 100 60 110 90 80 S150 60 180 50 S250 20 300 10"
                      fill="none"
                      stroke="#F26B1D"
                      strokeWidth="4"
                      strokeLinecap="round"
                      initial={{ pathLength: 0 }}
                      whileInView={{ pathLength: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 2, ease: "easeInOut" }}
                    />
                  </svg>
                </div>
                <div className="lap-rows"><b /><b /><b /></div>
              </div>
              <div className="lap-base" />
            </div>
          </Parallax>
        </Reveal>
      </div>
    </Section>
  );
}

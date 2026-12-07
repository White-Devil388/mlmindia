import { motion } from "framer-motion";
import Section from "./Section.jsx";
import Reveal from "./anim/Reveal.jsx";
import { plans } from "../data/content.js";
import { openDemoModal } from "../utils/demoActions.js";

export default function PlansTable() {
  return (
    <Section id="plans" title={<>Types of <span>MLM Compensation Plans</span></>} sub="Pick a ready plan or let us build a custom one.">
      <Reveal>
        <div className="tbl-wrap">
          <table>
            <thead><tr><th>Plan</th><th>How it works</th><th>Best for</th><th /></tr></thead>
            <tbody>
              {plans.map((p, i) => (
                <motion.tr
                  key={p.name}
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ delay: (i % 6) * 0.05, duration: 0.5, ease: "easeOut" }}
                >
                  <td><b>{p.name}</b></td>
                  <td>{p.desc}</td>
                  <td>{p.best}</td>
                  <td>
                    <button type="button" className="btn btn-primary btn-sm" onClick={() => openDemoModal(p.name)}>
                      Demo
                    </button>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </Reveal>
    </Section>
  );
}

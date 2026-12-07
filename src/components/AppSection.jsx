import { Fragment } from "react";
import { motion } from "framer-motion";
import Section from "./Section.jsx";
import Reveal from "./anim/Reveal.jsx";
import Magnet from "./anim/Magnet.jsx";

export function AppSection() {
  return (
    <Section>
      <div className="split">
        <Reveal dir="left">
          <h2 style={{ fontSize: "2rem" }}>Manage Your Network <span className="accent">on the Go</span></h2>
          <p style={{ color: "var(--muted)", margin: "14px 0 22px" }}>
            Android and iOS apps for members and admins: track team, earnings and payouts anywhere.
          </p>
          <div className="hero-cta">
            <Magnet><a href="#contact" className="btn btn-dark">Google Play</a></Magnet>
            <Magnet><a href="#contact" className="btn btn-dark">App Store</a></Magnet>
          </div>
        </Reveal>

        <Reveal dir="right">
          <div className="phone-wrap">
            <motion.div
              className="phone"
              animate={{ y: [0, -16, 0], rotate: [-2, 2, -2] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            >
              <div className="phone-screen">
                <div className="p-card">Total Earnings<b>₹ 48,250</b></div>
                <div className="p-line" />
                <div className="p-line w60" />
                <div className="p-bars">
                  {[40, 70, 55, 90, 65].map((h, i) => (
                    <motion.i
                      key={i}
                      style={{ height: `${h}%`, originY: 1 }}
                      initial={{ scaleY: 0 }}
                      whileInView={{ scaleY: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.3 + i * 0.1, duration: 0.8, ease: "easeOut" }}
                    />
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}

const blocks = [
  { n: "Block #1", h: "0x9f3a…c21" },
  { n: "Block #2", h: "0x4be7…a90" },
  { n: "Block #3", h: "0xd102…7fe" },
];

export function Blockchain() {
  return (
    <Section alt>
      <div className="split">
        <Reveal dir="left">
          <div className="ph chain-ph">
            <div className="chain">
              {blocks.map((b, i) => (
                <Fragment key={b.n}>
                  <motion.div
                    className="blk"
                    initial={{ opacity: 0, scale: 0.6, y: 30 }}
                    whileInView={{ opacity: 1, scale: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.3, type: "spring", stiffness: 180, damping: 14 }}
                  >
                    <b>{b.n}</b>
                    <small>{b.h}</small>
                  </motion.div>
                  {i < blocks.length - 1 && (
                    <motion.i
                      className="link-ln"
                      initial={{ scaleX: 0 }}
                      whileInView={{ scaleX: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.3 + 0.25, duration: 0.4 }}
                    />
                  )}
                </Fragment>
              ))}
            </div>
          </div>
        </Reveal>
        <Reveal dir="right">
          <h2 style={{ fontSize: "2rem" }}>Blockchain & <span className="accent">Smart Contract</span> Support</h2>
          <p style={{ color: "var(--muted)", margin: "14px 0 22px" }}>
            Decentralized, crypto and token based MLM platforms with transparent, automated smart contract payouts.
          </p>
          <Magnet><a href="#contact" className="btn btn-primary">Know More</a></Magnet>
        </Reveal>
      </div>
    </Section>
  );
}

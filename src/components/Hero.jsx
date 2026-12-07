import { motion } from "framer-motion";
import { FaPlayCircle, FaArrowRight } from "react-icons/fa";
import { useSiteConfig } from "../data/siteConfig.js";
import { openDemoModal } from "../utils/demoActions.js";
import Reveal from "./anim/Reveal.jsx";
import Magnet from "./anim/Magnet.jsx";

export default function Hero() {
  const { hero } = useSiteConfig();
  return (
    <section id="home" className="hero hero-clean">
      <div className="container hero-z">
        <div className="hero-in hero-in-clean">
          <div>
            <motion.h1
              className="hero-title-clean"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            >
              {hero.titleBefore}{" "}
              <span className="accent">{hero.highlight}</span>
              <br />
              in India
              <br />
              For Every Business Model
            </motion.h1>

            <Reveal delay={0.18}>
              <p className="hero-desc-clean">{hero.text}</p>
            </Reveal>

            <Reveal delay={0.32} className="hero-cta">
              <Magnet>
                <button type="button" className="btn btn-hero-orange" onClick={() => openDemoModal("Free MLM Software Demo")}>
                  <FaPlayCircle /> {hero.ctaPrimary || "Free Demo"}
                </button>
              </Magnet>
              <Magnet>
                <a href="#plans" className="btn btn-hero-black">
                  {hero.ctaSecondary || "View Plans"} <FaArrowRight />
                </a>
              </Magnet>
            </Reveal>
          </div>

          <motion.div
            className="hero-video-wrap"
            initial={{ opacity: 0, scale: 0.96, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          >
            <video
              className="hero-video"
              src="/videos/hero-network.mp4"
              aria-label="MLM INDIA Network Marketing Software Animation"
              preload="metadata"
              autoPlay
              loop
              muted
              playsInline
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}

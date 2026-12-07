import { motion } from "framer-motion";
import { FaArrowLeft, FaExternalLinkAlt, FaArrowRight } from "react-icons/fa";
import Reveal from "./anim/Reveal.jsx";
import Magnet from "./anim/Magnet.jsx";
import Breadcrumb from "./Breadcrumb.jsx";
import Faq from "./Faq.jsx";
import { openDemoModal } from "../utils/demoActions.js";
import { servicesPageList } from "../data/content.js";

export default function ServicesPage({ onGoHome }) {
  return (
    <div className="svc-page">
      <section className="svc-hero">
        <div className="container">
          <button type="button" className="svc-back" onClick={() => onGoHome("#home")}>
            <FaArrowLeft /> Back to Home
          </button>
          <Breadcrumb current="Services" onGoHome={onGoHome} />
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="sr-only">MLM Software </span>SERVICES
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15, duration: 0.6 }}
          >
            Complete MLM Software, Mobile Apps, Smart Payment Gateway, TecMeet, TecWap, MLM Calculator, AI Voice Agent, Bulk SMS & Bulk Mailing.
          </motion.p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="sec-head">
            <Reveal>
              <h2>
                Inefficient Process? Our Software <span>Solves It All</span>
              </h2>
            </Reveal>
            <motion.i
              className="sec-bar"
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
            />
          </div>

          <div className="svc-rows">
            {servicesPageList.map((s, idx) => {
              const reversed = idx % 2 === 1;
              return (
                <div className={`svc-row ${reversed ? "rev" : ""}`} key={s.id}>
                  <Reveal dir={reversed ? "right" : "left"} className="svc-row-vis">
                    <div className="svc-img-card">
                      <img src={s.img} alt={s.title} loading="lazy" />
                    </div>
                  </Reveal>

                  <Reveal dir={reversed ? "left" : "right"} className="svc-row-info">
                    <h3>{s.title}</h3>
                    <p>{s.desc}</p>
                    <div className="svc-row-cta">
                      <Magnet>
                        <a href="#contact" className="btn btn-primary">
                          Find Out More <FaArrowRight style={{ fontSize: "0.8rem" }} />
                        </a>
                      </Magnet>
                      {s.hasDemo && (
                        <button type="button" className="btn btn-outline" onClick={() => openDemoModal(`${s.title} Live Demo`)}>
                          Live Demo <FaExternalLinkAlt style={{ fontSize: "0.78rem" }} />
                        </button>
                      )}
                    </div>
                  </Reveal>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <Faq />
    </div>
  );
}

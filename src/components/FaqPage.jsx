import { motion } from "framer-motion";
import { FaArrowLeft } from "react-icons/fa";
import Breadcrumb from "./Breadcrumb.jsx";
import Faq from "./Faq.jsx";
import { CtaBanner } from "./CardGrids.jsx";

export default function FaqPage({ onGoHome }) {
  return (
    <div className="faq-page">
      <section className="svc-hero">
        <div className="container">
          <button type="button" className="svc-back" onClick={() => onGoHome("#home")}>
            <FaArrowLeft /> Back to Home
          </button>
          <Breadcrumb current="FAQ" onGoHome={onGoHome} />
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            Frequently Asked Questions
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15, duration: 0.6 }}
          >
            Find answers about MLM software plans, customization, mobile apps, security, pricing, and post-launch support.
          </motion.p>
        </div>
      </section>

      <Faq />
      <CtaBanner />
    </div>
  );
}

import { motion } from "framer-motion";
import { FaArrowLeft } from "react-icons/fa";
import Breadcrumb from "./Breadcrumb.jsx";
import Integrations from "./Integrations.jsx";
import { CtaBanner } from "./CardGrids.jsx";

export default function IntegrationsPage({ onGoHome }) {
  return (
    <div className="integ-page">
      <section className="svc-hero">
        <div className="container">
          <button type="button" className="svc-back" onClick={() => onGoHome("#home")}>
            <FaArrowLeft /> Back to Home
          </button>
          <Breadcrumb current="Integrations" onGoHome={onGoHome} />
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            Software Integrations
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15, duration: 0.6 }}
          >
            Seamless integrations with Razorpay, PayU, Stripe, UPI, IMPS Payouts, WhatsApp API, SMS, E-Commerce &amp; Blockchain.
          </motion.p>
        </div>
      </section>

      <Integrations />
      <CtaBanner />
    </div>
  );
}

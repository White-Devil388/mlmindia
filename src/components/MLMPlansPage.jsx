import { motion } from "framer-motion";
import { FaArrowLeft } from "react-icons/fa";
import Breadcrumb from "./Breadcrumb.jsx";
import PlansTable from "./PlansTable.jsx";
import { PlanCards, CtaBanner } from "./CardGrids.jsx";

export default function MLMPlansPage({ onGoHome }) {
  return (
    <div className="plans-page">
      <section className="svc-hero">
        <div className="container">
          <button type="button" className="svc-back" onClick={() => onGoHome("#home")}>
            <FaArrowLeft /> Back to Home
          </button>
          <Breadcrumb current="MLM Plans" onGoHome={onGoHome} />
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            MLM Compensation Plans
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15, duration: 0.6 }}
          >
            Explore Binary, Matrix, Unilevel, Board, Generation, Monoline, Hybrid, Investment &amp; Repurchase MLM software plans built for scale.
          </motion.p>
        </div>
      </section>

      <PlanCards />
      <PlansTable />
      <CtaBanner />
    </div>
  );
}

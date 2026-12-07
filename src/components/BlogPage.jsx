import { motion } from "framer-motion";
import { FaArrowLeft } from "react-icons/fa";
import Breadcrumb from "./Breadcrumb.jsx";
import Blog from "./Blog.jsx";
import { CtaBanner } from "./CardGrids.jsx";

export default function BlogPage({ onGoHome }) {
  return (
    <div className="blog-page">
      <section className="svc-hero">
        <div className="container">
          <button type="button" className="svc-back" onClick={() => onGoHome("#home")}>
            <FaArrowLeft /> Back to Home
          </button>
          <Breadcrumb current="Blog" onGoHome={onGoHome} />
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            MLM INDIA Blog
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15, duration: 0.6 }}
          >
            Guides, compensation plan comparisons, and direct selling industry insights from MLM INDIA experts.
          </motion.p>
        </div>
      </section>

      <Blog />
      <CtaBanner />
    </div>
  );
}

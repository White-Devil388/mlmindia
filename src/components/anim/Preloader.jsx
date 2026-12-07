import { useEffect } from "react";
import { motion } from "framer-motion";

export default function Preloader({ onDone }) {
  useEffect(() => {
    document.body.classList.add("lock");
    const t = setTimeout(onDone, 1700);
    return () => {
      clearTimeout(t);
      document.body.classList.remove("lock");
    };
  }, [onDone]);

  return (
    <motion.div
      className="pre"
      initial={{ y: 0 }}
      exit={{ y: "-100%" }}
      transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
    >
      <motion.img
        src="/logo.png"
        alt="MLM INDIA"
        initial={{ scale: 0.6, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
      />
      <div className="pre-bar">
        <motion.i initial={{ width: 0 }} animate={{ width: "100%" }} transition={{ duration: 1.5, ease: "easeInOut" }} />
      </div>
    </motion.div>
  );
}

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaTimes, FaCheckCircle, FaWhatsapp, FaPhoneAlt, FaUserShield } from "react-icons/fa";
import { saveLead } from "../utils/demoActions.js";
import { useSiteConfig } from "../data/siteConfig.js";

const planOptions = [
  "Binary Plan",
  "Matrix Plan",
  "Unilevel Plan",
  "Board Plan",
  "Generation Plan",
  "Monoline Plan",
  "Hybrid Plan",
  "Investment Plan",
  "Repurchase Plan",
  "Custom MLM Plan",
];

export default function DemoModal() {
  const { site } = useSiteConfig();
  const [open, setOpen] = useState(false);
  const [topic, setTopic] = useState("");
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: "", phone: "", email: "", plan: "" });

  useEffect(() => {
    const onOpen = (e) => {
      const detail = typeof e.detail === "string" ? e.detail : "";
      const matched = planOptions.find((p) => detail.toLowerCase().includes(p.replace(" Plan", "").toLowerCase()));
      setTopic(detail);
      setSent(false);
      setForm((f) => ({ ...f, plan: matched || "" }));
      setOpen(true);
    };
    const onKey = (e) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("mlm_open_demo", onOpen);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("mlm_open_demo", onOpen);
      window.removeEventListener("keydown", onKey);
    };
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    const interest = form.plan || topic || "Callback / Free Demo";
    saveLead({
      id: Date.now(),
      name: form.name.trim(),
      email: form.email.trim(),
      phone: form.phone.trim(),
      message: `[Demo: ${interest}] Requested a callback`,
      date: new Date().toLocaleDateString("en-IN"),
      status: "New",
    });
    setSent(true);
    setForm({ name: "", phone: "", email: "", plan: "" });
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="plan-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setOpen(false)}
        >
          <motion.div
            className="cb-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="cb-modal-title"
            initial={{ opacity: 0, scale: 0.92, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 16 }}
            transition={{ type: "spring", stiffness: 280, damping: 24 }}
            onClick={(e) => e.stopPropagation()}
          >
            <button type="button" className="cb-close" onClick={() => setOpen(false)} aria-label="Close">
              <FaTimes />
            </button>

            <h3 id="cb-modal-title" className="cb-title">
              <span className="accent">D</span>o you want to talk about your needs for MLM software?
            </h3>

            {sent ? (
              <div className="demo-popup-ok" style={{ padding: "24px 8px" }}>
                <FaCheckCircle />
                <h4>Callback Request Submitted!</h4>
                <p>Thank you! Our team has received your details and will call you shortly.</p>
                <button type="button" className="cb-submit" onClick={() => setOpen(false)}>
                  Done
                </button>
              </div>
            ) : (
              <form className="cb-form" onSubmit={handleSubmit}>
                <input
                  required
                  placeholder="Full Name"
                  value={form.name}
                  onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                />
                <input
                  required
                  type="tel"
                  inputMode="numeric"
                  maxLength={16}
                  pattern="[0-9+\-\s]{7,16}"
                  title="Only numbers are allowed"
                  placeholder="Contact Number"
                  value={form.phone}
                  onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value.replace(/[^0-9+\-\s]/g, "") }))}
                />
                <input
                  required
                  type="email"
                  placeholder="Email Address"
                  value={form.email}
                  onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                />
                <select
                  value={form.plan}
                  onChange={(e) => setForm((f) => ({ ...f, plan: e.target.value }))}
                  aria-label="Which Plan Do You Need?"
                >
                  <option value="">Which Plan Do You Need? (optional)</option>
                  {planOptions.map((p) => (
                    <option key={p} value={p}>{p}</option>
                  ))}
                  {topic && !planOptions.includes(topic) && (
                    <option value={topic}>{topic}</option>
                  )}
                </select>

                <button type="submit" className="cb-submit">
                  Request A Callback Now
                </button>

                <div className="cb-safe">
                  <FaUserShield /> Your contact detail is 100% safe with us
                </div>
              </form>
            )}

            <div className="cb-divider"><span>OR CONTACT US DIRECTLY</span></div>

            <div className="cb-direct">
              <a
                href={`https://wa.me/${site.whatsapp}`}
                target="_blank"
                rel="noreferrer"
                className="cb-wa"
              >
                <FaWhatsapp /> Chat on WhatsApp
              </a>
              <a href={`tel:${site.phone.replace(/\s+/g, "")}`} className="cb-call">
                <FaPhoneAlt /> {site.phone}
              </a>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

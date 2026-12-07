import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaTimes, FaCheckCircle, FaRocket } from "react-icons/fa";

export function openDemoModal(topic = "MLM Software Demo") {
  window.dispatchEvent(new CustomEvent("mlm_open_demo", { detail: topic }));
}

export function saveLead(lead) {
  try {
    const prev = JSON.parse(localStorage.getItem("mlm_india_leads") || "[]");
    const next = [lead, ...(Array.isArray(prev) ? prev : [])];
    localStorage.setItem("mlm_india_leads", JSON.stringify(next));
    window.dispatchEvent(new Event("mlm_leads_updated"));
  } catch {
    // ignore storage errors
  }
}

export default function DemoModal() {
  const [open, setOpen] = useState(false);
  const [topic, setTopic] = useState("MLM Software Demo");
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: "", phone: "", email: "", message: "" });

  useEffect(() => {
    const onOpen = (e) => {
      setTopic(e.detail || "MLM Software Demo");
      setSent(false);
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
    saveLead({
      id: Date.now(),
      name: form.name.trim(),
      email: form.email.trim(),
      phone: form.phone.trim(),
      message: `[Demo: ${topic}] ${form.message.trim() || "Requested live demo"}`,
      date: new Date().toLocaleDateString("en-IN"),
      status: "New",
    });
    setSent(true);
    setForm({ name: "", phone: "", email: "", message: "" });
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
            className="demo-popup"
            role="dialog"
            aria-modal="true"
            initial={{ opacity: 0, scale: 0.92, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 16 }}
            transition={{ type: "spring", stiffness: 280, damping: 24 }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="plan-modal-head">
              <div className="plan-modal-title-wrap">
                <span className="plan-modal-ico"><FaRocket /></span>
                <div>
                  <h3>Book a Free Live Demo</h3>
                  <small>{topic}</small>
                </div>
              </div>
              <button type="button" className="plan-modal-close" onClick={() => setOpen(false)} aria-label="Close">
                <FaTimes />
              </button>
            </div>

            {sent ? (
              <div className="demo-popup-ok">
                <FaCheckCircle />
                <h4>Demo Request Submitted!</h4>
                <p>Thank you! Our team has received your request for <b>{topic}</b> and will contact you shortly.</p>
                <button type="button" className="btn btn-primary" onClick={() => setOpen(false)}>
                  Done
                </button>
              </div>
            ) : (
              <form className="demo-popup-form" onSubmit={handleSubmit}>
                <label>
                  <span>Selected Plan / Demo</span>
                  <input value={topic} onChange={(e) => setTopic(e.target.value)} required />
                </label>
                <div className="ws-fields g2">
                  <label>
                    <span>Your Name *</span>
                    <input
                      required
                      placeholder="Full Name"
                      value={form.name}
                      onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                    />
                  </label>
                  <label>
                    <span>Phone / WhatsApp *</span>
                    <input
                      required
                      type="tel"
                      inputMode="numeric"
                      maxLength={16}
                      pattern="[0-9+\-\s]{7,16}"
                      title="Only numbers are allowed"
                      placeholder="+91 98XXX XXXXX"
                      value={form.phone}
                      onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value.replace(/[^0-9+\-\s]/g, "") }))}
                    />
                  </label>
                </div>
                <label>
                  <span>Email Address *</span>
                  <input
                    required
                    type="email"
                    placeholder="you@company.com"
                    value={form.email}
                    onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                  />
                </label>
                <label>
                  <span>Requirements (Optional)</span>
                  <textarea
                    rows={3}
                    placeholder="Tell us about your MLM plan or requirements..."
                    value={form.message}
                    onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
                  />
                </label>
                <button type="submit" className="btn btn-primary" style={{ width: "100%", justifyContent: "center" }}>
                  Request Live Demo →
                </button>
              </form>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

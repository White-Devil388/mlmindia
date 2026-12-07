import { useState } from "react";
import { motion } from "framer-motion";
import { FaArrowLeft, FaPhoneAlt, FaEnvelope, FaGlobe, FaMapMarkerAlt, FaWhatsapp, FaCheckCircle } from "react-icons/fa";
import { useSiteConfig } from "../data/siteConfig.js";
import Breadcrumb from "./Breadcrumb.jsx";
import { saveLead } from "../utils/demoActions.js";

export default function ContactPage({ onGoHome }) {
  const { site } = useSiteConfig();
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    const form = e.target;
    saveLead({
      id: Date.now(),
      name: form[0]?.value || "Visitor",
      email: form[1]?.value || "",
      phone: form[2]?.value || "",
      message: form[3]?.value || "",
      date: new Date().toLocaleDateString("en-IN"),
      status: "New",
    });
    setSent(true);
    form.reset();
  };

  return (
    <div className="contact-page">
      <section className="svc-hero">
        <div className="container">
          <button type="button" className="svc-back" onClick={() => onGoHome("#home")}>
            <FaArrowLeft /> Back to Home
          </button>
          <Breadcrumb current="Contact" onGoHome={onGoHome} />
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            Contact Us<span className="sr-only"> - MLM INDIA Software Company</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15, duration: 0.6 }}
          >
            Get in touch with MLM INDIA for a free live demo, custom compensation plan consultation, or pricing quote.
          </motion.p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2 className="sr-only">Contact MLM INDIA Sales &amp; Support</h2>
          <div className="split" style={{ alignItems: "start" }}>
            <div className="card" style={{ display: "grid", gap: 18 }}>
              <h3 style={{ fontSize: "1.35rem" }}>Direct Contact Details</h3>
              <p style={{ color: "var(--muted)" }}>Reach out to our team by phone, WhatsApp, email or visit any of our India offices.</p>

              <div className="cnt-list">
                <a href={`mailto:${site.email}`} className="cnt-item">
                  <span><FaEnvelope /></span>
                  <div><small>Email</small><b>{site.email}</b></div>
                </a>
                {site.phones.map((ph) => (
                  <a href={`tel:${ph.replace(/\s+/g, "")}`} className="cnt-item" key={ph}>
                    <span><FaPhoneAlt /></span>
                    <div><small>Phone</small><b>{ph}</b></div>
                  </a>
                ))}
                <a href={site.website} target="_blank" rel="noreferrer" className="cnt-item">
                  <span><FaGlobe /></span>
                  <div><small>Website</small><b>{site.website}</b></div>
                </a>
              </div>

              <a
                href={`https://wa.me/${site.whatsapp}`}
                target="_blank"
                rel="noreferrer"
                className="btn btn-wa"
                style={{ width: "fit-content" }}
              >
                <FaWhatsapp /> Chat on WhatsApp
              </a>
            </div>

            <div className="card">
              <h3 style={{ fontSize: "1.35rem", marginBottom: 14 }}>Send Us a Message</h3>
              {sent ? (
                <div className="demo-popup-ok" style={{ padding: "24px 10px" }}>
                  <FaCheckCircle />
                  <h4>Message Sent!</h4>
                  <p>Thank you for contacting MLM INDIA. Our team will reach out shortly.</p>
                  <button type="button" className="btn btn-primary btn-sm" onClick={() => setSent(false)}>
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form className="demo-popup-form" style={{ padding: 0 }} onSubmit={handleSubmit}>
                  <label>
                    <span>Your Name *</span>
                    <input required placeholder="Full Name" />
                  </label>
                  <label>
                    <span>Email Address *</span>
                    <input required type="email" placeholder="you@company.com" />
                  </label>
                  <label>
                    <span>Phone Number *</span>
                    <input
                      required
                      type="tel"
                      inputMode="numeric"
                      maxLength={16}
                      pattern="[0-9+\-\s]{7,16}"
                      title="Only numbers are allowed"
                      placeholder="+91 98XXX XXXXX"
                      onInput={(e) => { e.target.value = e.target.value.replace(/[^0-9+\-\s]/g, ""); }}
                    />
                  </label>
                  <label>
                    <span>Message / Plan Requirement</span>
                    <textarea rows={4} placeholder="Tell us about your MLM business requirements..." />
                  </label>
                  <button type="submit" className="btn btn-primary" style={{ justifyContent: "center" }}>
                    Submit Enquiry →
                  </button>
                </form>
              )}
            </div>
          </div>

          <div style={{ marginTop: 48 }}>
            <h3 style={{ fontSize: "1.3rem", marginBottom: 18 }}>Our Offices Across India</h3>
            <div className="f-office-grid">
              {site.offices.map((addr) => (
                <div className="card" key={addr} style={{ display: "flex", gap: 12, alignItems: "flex-start" }}>
                  <FaMapMarkerAlt style={{ color: "var(--orange)", marginTop: 4, flex: "none" }} />
                  <p style={{ margin: 0 }}>{addr}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

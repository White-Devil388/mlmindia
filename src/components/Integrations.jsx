import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FaUniversity, FaMobileAlt, FaWallet, FaExchangeAlt,
  FaSms, FaEnvelope, FaWhatsapp, FaBell,
  FaShoppingCart, FaBoxOpen, FaTags, FaRedo,
  FaUsers, FaChartLine, FaFilter, FaHeadset,
  FaBitcoin, FaEthereum, FaShieldAlt, FaFileContract,
} from "react-icons/fa";
import Section from "./Section.jsx";
import Reveal from "./anim/Reveal.jsx";
import { integrations } from "../data/content.js";

const paymentGateways = [
  { name: "Razorpay", sub: "Cards · UPI · NetBanking", color: "#2B83EA", badge: "R" },
  { name: "PayU", sub: "Instant Checkout", color: "#589D24", badge: "PayU" },
  { name: "Stripe", sub: "Global Payments", color: "#635BFF", badge: "S" },
  { name: "PayPal", sub: "International", color: "#003087", badge: "PP" },
  { name: "UPI", sub: "BHIM · GPay · QR", color: "#F26B1D", badge: "UPI" },
  { name: "PhonePe", sub: "Wallet & UPI", color: "#5F259F", badge: "Pe" },
  { name: "Paytm", sub: "All-in-One PG", color: "#002970", badge: "Paytm" },
  { name: "Cashfree", sub: "Auto Payouts", color: "#6E45E2", badge: "CF" },
];

const tabCollages = {
  1: [
    { name: "IMPS / NEFT", sub: "Direct Bank", color: "#2563EB", Icon: FaUniversity },
    { name: "UPI AutoPay", sub: "Instant Settlement", color: "#138808", Icon: FaMobileAlt },
    { name: "E-Wallet", sub: "Internal Transfers", color: "#F26B1D", Icon: FaWallet },
    { name: "Batch Payout", sub: "Scheduled Cycles", color: "#0B0B0F", Icon: FaExchangeAlt },
  ],
  2: [
    { name: "SMS OTP", sub: "DLT Approved", color: "#F26B1D", Icon: FaSms },
    { name: "Email SMTP", sub: "Payout Alerts", color: "#2563EB", Icon: FaEnvelope },
    { name: "WhatsApp API", sub: "Instant Updates", color: "#138808", Icon: FaWhatsapp },
    { name: "Push Alerts", sub: "Mobile & Web", color: "#635BFF", Icon: FaBell },
  ],
  3: [
    { name: "Product Store", sub: "BV / PV Sync", color: "#F26B1D", Icon: FaShoppingCart },
    { name: "Inventory", sub: "Stock & Dispatch", color: "#2563EB", Icon: FaBoxOpen },
    { name: "Coupons & Epin", sub: "Promo Codes", color: "#138808", Icon: FaTags },
    { name: "Repurchase", sub: "Auto Monthly", color: "#0B0B0F", Icon: FaRedo },
  ],
  4: [
    { name: "Lead Capture", sub: "Landing Forms", color: "#2563EB", Icon: FaFilter },
    { name: "Member CRM", sub: "Downline Notes", color: "#F26B1D", Icon: FaUsers },
    { name: "Conversion", sub: "Funnel Analytics", color: "#138808", Icon: FaChartLine },
    { name: "Support Desk", sub: "Ticket System", color: "#635BFF", Icon: FaHeadset },
  ],
  5: [
    { name: "USDT / Crypto", sub: "Multi-Chain", color: "#F7931A", Icon: FaBitcoin },
    { name: "Smart Contracts", sub: "Auto Distribution", color: "#627EEA", Icon: FaEthereum },
    { name: "Web3 Wallets", sub: "MetaMask & Trust", color: "#2563EB", Icon: FaFileContract },
    { name: "Audit & Security", sub: "On-Chain Logs", color: "#138808", Icon: FaShieldAlt },
  ],
};

export default function Integrations() {
  const [i, setI] = useState(0);
  const items = i === 0 ? paymentGateways : tabCollages[i] || [];

  return (
    <Section id="integrations" alt title={<>Must-Have MLM Software <span>Integrations</span> for Business Success</>}>
      <div className="integ">
        <Reveal dir="left" className="integ-tabs">
          {integrations.map((it, idx) => (
            <button key={it.name} className={idx === i ? "on" : ""} onClick={() => setI(idx)}>
              {idx === i && (
                <motion.span layoutId="integ-pill" className="pill-bg" transition={{ type: "spring", stiffness: 380, damping: 30 }} />
              )}
              <span className="pill-t">{it.name}</span>
            </button>
          ))}
        </Reveal>

        <Reveal dir="right">
          <div className="integ-panel">
            <AnimatePresence mode="wait">
              <motion.div
                key={i}
                initial={{ opacity: 0, x: 40 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -40 }}
                transition={{ duration: 0.3 }}
              >
                <h3 style={{ fontSize: "1.4rem", marginBottom: 10 }}>{integrations[i].name}</h3>
                <p style={{ color: "var(--muted)" }}>{integrations[i].text}</p>

                <div className="ph integ-collage-wrap" style={{ marginTop: 22 }}>
                  <div className="orbit" style={{ opacity: 0.35 }}><i /><i /><i /></div>
                  <div className={`integ-collage ${i === 0 ? "pg-grid" : "feat-grid"}`}>
                    {items.map((item, idx) => (
                      <motion.div
                        className="pg-tile"
                        key={item.name}
                        initial={{ opacity: 0, y: 16, scale: 0.92 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        transition={{ delay: idx * 0.05, duration: 0.3 }}
                        whileHover={{ y: -4, scale: 1.03 }}
                      >
                        <div className="pg-badge" style={{ background: item.color }}>
                          {item.Icon ? <item.Icon /> : item.badge}
                        </div>
                        <div className="pg-info">
                          <b>{item.name}</b>
                          <small>{item.sub}</small>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}

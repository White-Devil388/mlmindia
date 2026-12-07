import { useEffect } from "react";

const SEO_MAP = {
  home: {
    title: "MLM INDIA | Best MLM Software Company in India",
    desc: "MLM INDIA is a leading MLM software development company in India offering Binary, Matrix, Unilevel, Board, Generation, Investment, Repurchase & Custom MLM software.",
  },
  plans: {
    title: "MLM Compensation Plans | Binary, Matrix, Unilevel, Board - MLM INDIA",
    desc: "Explore all MLM compensation plans supported by MLM INDIA: Binary, Matrix, Unilevel, Board, Generation, Monoline, Hybrid, Investment & Repurchase software.",
  },
  services: {
    title: "Services | MLM Software, Mobile App, Payment Gateway - MLM INDIA",
    desc: "Explore MLM INDIA services: MLM Software Development, Mobile App Development, Smart Payment Gateway, TecMeet, TecWap, MLM Calculator, Voice Agent, Bulk SMS & Bulk Mailing.",
  },
  demo: {
    title: "Live Demo | Test Admin & User MLM Software Panels - MLM INDIA",
    desc: "Try live MLM software demos for Binary, Matrix, Unilevel, Repurchase, Investment & Auto Pool plans with Admin and User panel access.",
  },
  pricing: {
    title: "Pricing Plans | Affordable MLM Software Packages in India - MLM INDIA",
    desc: "Compare MLM INDIA software pricing plans starting at ₹24,999 for Level, Binary, Matrix, ROI, Transaction-Based & Custom MLM solutions.",
  },
  integrations: {
    title: "Software Integrations | Payment Gateways, UPI, SMS, CRM - MLM INDIA",
    desc: "Integrate Razorpay, PayU, Stripe, PayPal, UPI, IMPS Payouts, WhatsApp API, SMS, E-Commerce & Blockchain with MLM INDIA software.",
  },
  faq: {
    title: "FAQ | MLM Software Questions & Answers - MLM INDIA",
    desc: "Get answers to frequently asked questions about MLM software development, custom plans, mobile apps, security, pricing, and support.",
  },
  blog: {
    title: "Blog | MLM Software Guides & Network Marketing Insights - MLM INDIA",
    desc: "Read expert articles on choosing the right MLM plan, Binary vs Matrix comparisons, and mobile apps for direct selling businesses.",
  },
  contact: {
    title: "Contact Us | Get Free MLM Software Demo & Quote - MLM INDIA",
    desc: "Contact MLM INDIA (+91 92018 19597, info@mlmindia.net) across Indore, Noida, Kolkata, Punjab, and Pune for a free MLM software demo.",
  },
};

export default function useDocumentMeta(page, isAdmin) {
  useEffect(() => {
    const metaDesc = document.querySelector('meta[name="description"]');
    const metaRobots = document.querySelector('meta[name="robots"]');

    if (isAdmin) {
      document.title = "Admin Panel | MLM INDIA";
      if (metaRobots) metaRobots.setAttribute("content", "noindex, nofollow");
      return;
    }

    if (metaRobots) metaRobots.setAttribute("content", "index, follow");
    const info = SEO_MAP[page] || SEO_MAP.home;
    document.title = info.title;
    if (metaDesc) metaDesc.setAttribute("content", info.desc);
  }, [page, isAdmin]);
}

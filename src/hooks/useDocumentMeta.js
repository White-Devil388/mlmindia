import { useEffect } from "react";

const BASE_URL = "https://mlmindia.net";

const SEO_MAP = {
  home: {
    path: "/",
    title: "MLM INDIA | Best MLM Software Company in India",
    desc: "MLM INDIA is a leading MLM software development company in India offering Binary, Matrix, Unilevel, Board, Generation, Investment, Repurchase & Custom MLM software.",
  },
  plans: {
    path: "/mlm-plans",
    title: "MLM Compensation Plans | Binary, Matrix, Unilevel, Board - MLM INDIA",
    desc: "Explore all MLM compensation plans supported by MLM INDIA: Binary, Matrix, Unilevel, Board, Generation, Monoline, Hybrid, Investment & Repurchase software.",
  },
  services: {
    path: "/services",
    title: "Services | MLM Software, Mobile App, Payment Gateway - MLM INDIA",
    desc: "Explore MLM INDIA services: MLM Software Development, Mobile App Development, Smart Payment Gateway, TecMeet, TecWap, MLM Calculator, Voice Agent, Bulk SMS & Bulk Mailing.",
  },
  demo: {
    path: "/live-demo",
    title: "Live Demo | Test Admin & User MLM Software Panels - MLM INDIA",
    desc: "Try live MLM software demos for Binary, Matrix, Unilevel, Repurchase, Investment & Auto Pool plans with Admin and User panel access.",
  },
  pricing: {
    path: "/pricing",
    title: "Pricing Plans | Affordable MLM Software Packages in India - MLM INDIA",
    desc: "Compare MLM INDIA software pricing plans starting at ₹24,999 for Level, Binary, Matrix, ROI, Transaction-Based & Custom MLM solutions.",
  },
  integrations: {
    path: "/integrations",
    title: "Software Integrations | Payment Gateways, UPI, SMS, CRM - MLM INDIA",
    desc: "Integrate Razorpay, PayU, Stripe, PayPal, UPI, IMPS Payouts, WhatsApp API, SMS, E-Commerce & Blockchain with MLM INDIA software.",
  },
  faq: {
    path: "/faq",
    title: "FAQ | MLM Software Questions & Answers - MLM INDIA",
    desc: "Get answers to frequently asked questions about MLM software development, custom plans, mobile apps, security, pricing, and support.",
  },
  blog: {
    path: "/blog",
    title: "Blog | MLM Software Guides & Network Marketing Insights - MLM INDIA",
    desc: "Read expert articles on choosing the right MLM plan, Binary vs Matrix comparisons, and mobile apps for direct selling businesses.",
  },
  contact: {
    path: "/contact",
    title: "Contact Us | Get Free MLM Software Demo & Quote - MLM INDIA",
    desc: "Contact MLM INDIA (+91 92018 19597, info@mlmindia.net) across Indore, Noida, Kolkata, Punjab, and Pune for a free MLM software demo.",
  },
};

function setMeta(selector, attr, value) {
  const el = document.querySelector(selector);
  if (el) el.setAttribute(attr, value);
}

export default function useDocumentMeta(page, isAdmin) {
  useEffect(() => {
    if (isAdmin) {
      document.title = "Admin Panel | MLM INDIA";
      setMeta('meta[name="robots"]', "content", "noindex, nofollow");
      return;
    }

    setMeta('meta[name="robots"]', "content", "index, follow");
    const info = SEO_MAP[page] || SEO_MAP.home;
    const canonicalUrl = `${BASE_URL}${info.path}`;

    document.title = info.title;
    setMeta('meta[name="description"]', "content", info.desc);
    setMeta('link[rel="canonical"]', "href", canonicalUrl);
    setMeta('meta[property="og:url"]', "content", canonicalUrl);
    setMeta('meta[property="og:title"]', "content", info.title);
    setMeta('meta[property="og:description"]', "content", info.desc);
    setMeta('meta[name="twitter:title"]', "content", info.title);
    setMeta('meta[name="twitter:description"]', "content", info.desc);

    let ldEl = document.getElementById("dynamic-breadcrumb-ld");
    if (info.path === "/") {
      if (ldEl) ldEl.remove();
      return;
    }
    if (!ldEl) {
      ldEl = document.createElement("script");
      ldEl.id = "dynamic-breadcrumb-ld";
      ldEl.type = "application/ld+json";
      document.head.appendChild(ldEl);
    }
    const label = info.title.split("|")[0].trim();
    ldEl.textContent = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${BASE_URL}/` },
        { "@type": "ListItem", position: 2, name: label, item: canonicalUrl },
      ],
    });
  }, [page, isAdmin]);
}

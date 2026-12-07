import { useState, useEffect } from "react";
import {
  site as defaultSite,
  hero as defaultHero,
  statement as defaultStatement,
  stats as defaultStats,
  rating as defaultRating,
  pricingPlans as defaultPricingPlans,
  faqs as defaultFaqs,
  cities as defaultCities,
  clients as defaultClients,
} from "./content.js";

const CONFIG_KEY = "mlm_india_site_config";
const EVENT_NAME = "mlm_config_updated";

export const defaultSections = {
  hero: true,
  features: true,
  whyBest: true,
  clients: true,
  stories: true,
  statement: true,
  whyChoose: true,
  integrations: true,
  plansTable: true,
  ctaBanner: true,
  planCards: true,
  services: true,
  addOns: true,
  blockchain: true,
  faq: true,
  stats: true,
  demoBanner: true,
  testimonials: true,
  blog: true,
  floatingChat: true,
};

export function getDefaultConfig() {
  return {
    site: { ...defaultSite },
    cities: [...defaultCities],
    hero: {
      ...defaultHero,
      ctaPrimary: "Free Demo",
      ctaSecondary: "View Plans",
    },
    statement: defaultStatement,
    stats: defaultStats.map((s) => ({ ...s })),
    rating: { ...defaultRating },
    pricingPlans: defaultPricingPlans.map((p) => ({ ...p, features: [...p.features] })),
    faqs: defaultFaqs.map((f) => ({ ...f })),
    clients: defaultClients.map((c) => ({ ...c })),
    sections: { ...defaultSections },
  };
}

export function loadSiteConfig() {
  const base = getDefaultConfig();
  try {
    const raw = localStorage.getItem(CONFIG_KEY);
    if (!raw) return base;
    const parsed = JSON.parse(raw);
    return {
      ...base,
      ...parsed,
      site: { ...base.site, ...(parsed.site || {}) },
      hero: { ...base.hero, ...(parsed.hero || {}) },
      rating: { ...base.rating, ...(parsed.rating || {}) },
      sections: { ...base.sections, ...(parsed.sections || {}) },
      cities: Array.isArray(parsed.cities) ? parsed.cities : base.cities,
      stats: Array.isArray(parsed.stats) ? parsed.stats : base.stats,
      pricingPlans: Array.isArray(parsed.pricingPlans) ? parsed.pricingPlans : base.pricingPlans,
      faqs: Array.isArray(parsed.faqs) ? parsed.faqs : base.faqs,
      clients: Array.isArray(parsed.clients) ? parsed.clients : base.clients,
    };
  } catch {
    return base;
  }
}

export function saveSiteConfig(nextConfig) {
  localStorage.setItem(CONFIG_KEY, JSON.stringify(nextConfig));
  window.dispatchEvent(new Event(EVENT_NAME));
}

export function resetSiteConfig() {
  localStorage.removeItem(CONFIG_KEY);
  const base = getDefaultConfig();
  window.dispatchEvent(new Event(EVENT_NAME));
  return base;
}

export function useSiteConfig() {
  const [config, setConfig] = useState(loadSiteConfig);

  useEffect(() => {
    const sync = () => setConfig(loadSiteConfig());
    window.addEventListener(EVENT_NAME, sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener(EVENT_NAME, sync);
      window.removeEventListener("storage", sync);
    };
  }, []);

  return config;
}

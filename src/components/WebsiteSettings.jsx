import { useState } from "react";
import { FaSave, FaUndo, FaPlus, FaTrash, FaCheckCircle } from "react-icons/fa";
import { loadSiteConfig, saveSiteConfig, resetSiteConfig } from "../data/siteConfig.js";

const sectionLabels = {
  hero: "Hero Section",
  features: "Features Grid (4×2)",
  whyBest: "Why We Are Best",
  clients: "Worldwide Clients Marquee",
  stories: "Success Stories",
  statement: "Scroll Statement Banner",
  whyChoose: "Why Choose MLM INDIA",
  integrations: "Integrations Tabs",
  plansTable: "Compensation Plans Table",
  ctaBanner: "CTA Demo Banner",
  planCards: "Compensation Plan Cards (3×3)",
  services: "Services Cards",
  addOns: "Popular Add-Ons",
  blockchain: "Blockchain & Smart Contract",
  faq: "FAQ Accordion",
  stats: "Stats & Rating Band",
  demoBanner: "Free Demo Laptop Banner",
  testimonials: "Client Testimonials",
  blog: "Latest Blog Posts",
  floatingChat: "Floating WhatsApp Button",
};

export default function WebsiteSettings() {
  const [cfg, setCfg] = useState(loadSiteConfig);
  const [subTab, setSubTab] = useState("brand");
  const [saved, setSaved] = useState(false);

  const commit = (next) => {
    setCfg(next);
    saveSiteConfig(next);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const handleSave = (e) => {
    e?.preventDefault();
    commit(cfg);
  };

  const handleReset = () => {
    const base = resetSiteConfig();
    setCfg(base);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const updateSite = (field, val) => setCfg((c) => ({ ...c, site: { ...c.site, [field]: val } }));
  const updateHero = (field, val) => setCfg((c) => ({ ...c, hero: { ...c.hero, [field]: val } }));

  return (
    <form className="ws-wrap" onSubmit={handleSave}>
      <div className="ws-head">
        <div className="ws-subtabs">
          {[
            ["brand", "Brand & Contact"],
            ["hero", "Hero & Text"],
            ["stats", "Stats & Rating"],
            ["pricing", "Pricing Plans"],
            ["faqs", "FAQs"],
            ["sections", "Section Visibility"],
          ].map(([key, label]) => (
            <button
              key={key}
              type="button"
              className={subTab === key ? "on" : ""}
              onClick={() => setSubTab(key)}
            >
              {label}
            </button>
          ))}
        </div>

        <div className="ws-actions">
          {saved && <span className="ws-saved"><FaCheckCircle /> Saved Live!</span>}
          <button type="button" className="btn btn-outline btn-sm" onClick={handleReset}>
            <FaUndo /> Reset Defaults
          </button>
          <button type="submit" className="btn btn-primary btn-sm">
            <FaSave /> Save Changes
          </button>
        </div>
      </div>

      {subTab === "brand" && (
        <div className="adm-card ws-grid">
          <h3>Brand, Contact &amp; Office Addresses</h3>
          <div className="ws-fields g2">
            <label>
              <span>Brand Name</span>
              <input value={cfg.site.name} onChange={(e) => updateSite("name", e.target.value)} />
            </label>
            <label>
              <span>Tagline</span>
              <input value={cfg.site.tagline} onChange={(e) => updateSite("tagline", e.target.value)} />
            </label>
            <label>
              <span>Primary Email</span>
              <input type="email" value={cfg.site.email} onChange={(e) => updateSite("email", e.target.value)} />
            </label>
            <label>
              <span>Website URL</span>
              <input value={cfg.site.website} onChange={(e) => updateSite("website", e.target.value)} />
            </label>
            <label>
              <span>WhatsApp Number (with country code, no +)</span>
              <input
                type="tel"
                inputMode="numeric"
                maxLength={15}
                value={cfg.site.whatsapp}
                onChange={(e) => updateSite("whatsapp", e.target.value.replace(/\D/g, ""))}
              />
            </label>
            <label>
              <span>Serving Cities (comma separated)</span>
              <input
                value={cfg.cities.join(", ")}
                onChange={(e) => setCfg((c) => ({ ...c, cities: e.target.value.split(",").map((x) => x.trim()).filter(Boolean) }))}
              />
            </label>
          </div>

          <div className="ws-list-sec">
            <div className="ws-list-head">
              <h4>Phone Numbers</h4>
              <button
                type="button"
                className="ws-add-btn"
                onClick={() => updateSite("phones", [...cfg.site.phones, "+91 "])}
              >
                <FaPlus /> Add Phone
              </button>
            </div>
            {cfg.site.phones.map((ph, idx) => (
              <div className="ws-inline-row" key={idx}>
                <input
                  type="tel"
                  inputMode="numeric"
                  maxLength={18}
                  value={ph}
                  onChange={(e) => {
                    const clean = e.target.value.replace(/[^0-9+\-\s]/g, "");
                    const next = [...cfg.site.phones];
                    next[idx] = clean;
                    updateSite("phones", next);
                    if (idx === 0) updateSite("phone", clean);
                  }}
                />
                <button
                  type="button"
                  className="adm-del"
                  onClick={() => updateSite("phones", cfg.site.phones.filter((_, i) => i !== idx))}
                >
                  <FaTrash />
                </button>
              </div>
            ))}
          </div>

          <div className="ws-list-sec">
            <div className="ws-list-head">
              <h4>Office Addresses</h4>
              <button
                type="button"
                className="ws-add-btn"
                onClick={() => updateSite("offices", [...cfg.site.offices, "New Office Address"])}
              >
                <FaPlus /> Add Office
              </button>
            </div>
            {cfg.site.offices.map((addr, idx) => (
              <div className="ws-inline-row" key={idx}>
                <input
                  value={addr}
                  onChange={(e) => {
                    const next = [...cfg.site.offices];
                    next[idx] = e.target.value;
                    updateSite("offices", next);
                    if (idx === 0) updateSite("address", e.target.value);
                  }}
                />
                <button
                  type="button"
                  className="adm-del"
                  onClick={() => updateSite("offices", cfg.site.offices.filter((_, i) => i !== idx))}
                >
                  <FaTrash />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {subTab === "hero" && (
        <div className="adm-card ws-grid">
          <h3>Hero Section &amp; Statement Text</h3>
          <div className="ws-fields g2">
            <label>
              <span>Heading Start</span>
              <input value={cfg.hero.titleBefore} onChange={(e) => updateHero("titleBefore", e.target.value)} />
            </label>
            <label>
              <span>Highlighted Orange Text</span>
              <input value={cfg.hero.highlight} onChange={(e) => updateHero("highlight", e.target.value)} />
            </label>
            <label>
              <span>Primary Button Text</span>
              <input value={cfg.hero.ctaPrimary} onChange={(e) => updateHero("ctaPrimary", e.target.value)} />
            </label>
            <label>
              <span>Secondary Button Text</span>
              <input value={cfg.hero.ctaSecondary} onChange={(e) => updateHero("ctaSecondary", e.target.value)} />
            </label>
          </div>
          <label className="ws-full">
            <span>Hero Description</span>
            <textarea rows={4} value={cfg.hero.text} onChange={(e) => updateHero("text", e.target.value)} />
          </label>
          <label className="ws-full">
            <span>Scroll Statement Banner Text</span>
            <textarea rows={2} value={cfg.statement} onChange={(e) => setCfg((c) => ({ ...c, statement: e.target.value }))} />
          </label>
        </div>
      )}

      {subTab === "stats" && (
        <div className="adm-card ws-grid">
          <h3>Counters &amp; Client Rating</h3>
          <div className="ws-fields g3">
            {cfg.stats.map((st, idx) => (
              <div className="ws-box" key={idx}>
                <label>
                  <span>Number Value</span>
                  <input
                    type="number"
                    value={st.value}
                    onChange={(e) => {
                      const next = [...cfg.stats];
                      next[idx] = { ...next[idx], value: Number(e.target.value) || 0 };
                      setCfg((c) => ({ ...c, stats: next }));
                    }}
                  />
                </label>
                <label>
                  <span>Suffix (e.g. +)</span>
                  <input
                    value={st.suffix}
                    onChange={(e) => {
                      const next = [...cfg.stats];
                      next[idx] = { ...next[idx], suffix: e.target.value };
                      setCfg((c) => ({ ...c, stats: next }));
                    }}
                  />
                </label>
                <label>
                  <span>Label</span>
                  <input
                    value={st.label}
                    onChange={(e) => {
                      const next = [...cfg.stats];
                      next[idx] = { ...next[idx], label: e.target.value };
                      setCfg((c) => ({ ...c, stats: next }));
                    }}
                  />
                </label>
              </div>
            ))}
          </div>

          <div className="ws-fields g2" style={{ marginTop: 10 }}>
            <label>
              <span>Rating Value (e.g. 4.6)</span>
              <input
                type="number"
                step="0.1"
                value={cfg.rating.value}
                onChange={(e) => setCfg((c) => ({ ...c, rating: { ...c.rating, value: Number(e.target.value) || 0 } }))}
              />
            </label>
            <label>
              <span>Out Of (e.g. 5)</span>
              <input
                type="number"
                value={cfg.rating.outOf}
                onChange={(e) => setCfg((c) => ({ ...c, rating: { ...c.rating, outOf: Number(e.target.value) || 5 } }))}
              />
            </label>
          </div>
        </div>
      )}

      {subTab === "pricing" && (
        <div className="adm-card ws-grid">
          <h3>Manage Pricing Packages</h3>
          <div className="ws-fields g2">
            {cfg.pricingPlans.map((plan, idx) => (
              <div className="ws-box" key={plan.id}>
                <div className="ws-box-top">
                  <b>{plan.name}</b>
                  <label className="ws-check">
                    <input
                      type="checkbox"
                      checked={!!plan.featured}
                      onChange={(e) => {
                        const next = [...cfg.pricingPlans];
                        next[idx] = { ...next[idx], featured: e.target.checked };
                        setCfg((c) => ({ ...c, pricingPlans: next }));
                      }}
                    />
                    <span>Highlighted</span>
                  </label>
                </div>
                <label>
                  <span>Plan Title</span>
                  <input
                    value={plan.name}
                    onChange={(e) => {
                      const next = [...cfg.pricingPlans];
                      next[idx] = { ...next[idx], name: e.target.value };
                      setCfg((c) => ({ ...c, pricingPlans: next }));
                    }}
                  />
                </label>
                <label>
                  <span>Price (e.g. ₹34,999 or Custom)</span>
                  <input
                    value={plan.price}
                    onChange={(e) => {
                      const next = [...cfg.pricingPlans];
                      next[idx] = { ...next[idx], price: e.target.value };
                      setCfg((c) => ({ ...c, pricingPlans: next }));
                    }}
                  />
                </label>
                <label>
                  <span>Subtitle</span>
                  <input
                    value={plan.sub}
                    onChange={(e) => {
                      const next = [...cfg.pricingPlans];
                      next[idx] = { ...next[idx], sub: e.target.value };
                      setCfg((c) => ({ ...c, pricingPlans: next }));
                    }}
                  />
                </label>
                <label>
                  <span>Top Badge (optional)</span>
                  <input
                    value={plan.popular || ""}
                    placeholder="e.g. ★ MOST POPULAR"
                    onChange={(e) => {
                      const next = [...cfg.pricingPlans];
                      next[idx] = { ...next[idx], popular: e.target.value };
                      setCfg((c) => ({ ...c, pricingPlans: next }));
                    }}
                  />
                </label>
                <label>
                  <span>Features (one per line)</span>
                  <textarea
                    rows={4}
                    value={plan.features.join("\n")}
                    onChange={(e) => {
                      const next = [...cfg.pricingPlans];
                      next[idx] = {
                        ...next[idx],
                        features: e.target.value.split("\n").map((f) => f.trim()).filter(Boolean),
                      };
                      setCfg((c) => ({ ...c, pricingPlans: next }));
                    }}
                  />
                </label>
              </div>
            ))}
          </div>
        </div>
      )}

      {subTab === "faqs" && (
        <div className="adm-card ws-grid">
          <div className="ws-list-head">
            <h3>Manage Frequently Asked Questions</h3>
            <button
              type="button"
              className="ws-add-btn"
              onClick={() => setCfg((c) => ({ ...c, faqs: [...c.faqs, { q: "New Question?", a: "Answer goes here." }] }))}
            >
              <FaPlus /> Add FAQ
            </button>
          </div>
          {cfg.faqs.map((f, idx) => (
            <div className="ws-box" key={idx}>
              <div className="ws-inline-row">
                <input
                  value={f.q}
                  placeholder="Question"
                  onChange={(e) => {
                    const next = [...cfg.faqs];
                    next[idx] = { ...next[idx], q: e.target.value };
                    setCfg((c) => ({ ...c, faqs: next }));
                  }}
                />
                <button
                  type="button"
                  className="adm-del"
                  onClick={() => setCfg((c) => ({ ...c, faqs: c.faqs.filter((_, i) => i !== idx) }))}
                >
                  <FaTrash />
                </button>
              </div>
              <textarea
                rows={2}
                value={f.a}
                placeholder="Answer"
                onChange={(e) => {
                  const next = [...cfg.faqs];
                  next[idx] = { ...next[idx], a: e.target.value };
                  setCfg((c) => ({ ...c, faqs: next }));
                }}
              />
            </div>
          ))}
        </div>
      )}

      {subTab === "sections" && (
        <div className="adm-card ws-grid">
          <h3>Show / Hide Website Sections</h3>
          <p style={{ color: "var(--muted)", fontSize: "0.86rem", marginTop: -8 }}>
            Toggle any section ON or OFF and click Save Changes to update the live website immediately.
          </p>
          <div className="ws-toggles">
            {Object.entries(sectionLabels).map(([key, label]) => (
              <label className="ws-toggle-item" key={key}>
                <span>{label}</span>
                <input
                  type="checkbox"
                  checked={cfg.sections[key] !== false}
                  onChange={(e) =>
                    setCfg((c) => ({
                      ...c,
                      sections: { ...c.sections, [key]: e.target.checked },
                    }))
                  }
                />
              </label>
            ))}
          </div>
        </div>
      )}
    </form>
  );
}

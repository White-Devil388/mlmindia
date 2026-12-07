import { useState, useEffect, useMemo, useCallback, lazy, Suspense } from "react";
import { motion } from "framer-motion";
import {
  FaLock, FaEye, FaEyeSlash, FaSignOutAlt, FaUsers,
  FaChartBar, FaRupeeSign, FaSlidersH, FaBuilding, FaArrowLeft, FaTrash, FaCheckCircle,
} from "react-icons/fa";
import usePagination from "../hooks/usePagination.js";
import { pricingPlans, plans, servicesPageList, liveDemos } from "../data/content.js";

const WebsiteSettings = lazy(() => import("./WebsiteSettings.jsx"));
const ClientsManager = lazy(() => import("./ClientsManager.jsx"));

const SESSION_KEY = "mlm_india_admin_auth";
const LEADS_KEY = "mlm_india_leads";
const ADMIN_USER = "mlmadmin";
// SHA-256 of "Mlmadmin123"
const PASS_HASH = "65f0987a003d255d3a0f1fbd8e1ff05cd9f0261ea9d6471b9f087b7451892185";

async function hashText(text) {
  if (window.crypto?.subtle) {
    const buf = await window.crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
    return Array.from(new Uint8Array(buf)).map((b) => b.toString(16).padStart(2, "0")).join("");
  }
  return text;
}

const seedLeads = [
  { id: 1, name: "Rahul Sharma", email: "rahul@example.com", phone: "+91 98260 11223", message: "Interested in Binary Plan + Mobile App demo.", date: "Today", status: "New" },
  { id: 2, name: "Priya Verma", email: "priya@example.com", phone: "+91 98930 44556", message: "Need custom Repurchase + E-Commerce MLM software.", date: "Yesterday", status: "Contacted" },
];

export default function AdminPanel({ onExit }) {
  const [authed, setAuthed] = useState(() => sessionStorage.getItem(SESSION_KEY) === "1");
  const [user, setUser] = useState("");
  const [pass, setPass] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [err, setErr] = useState("");
  const [tab, setTab] = useState("overview");
  const [leads, setLeads] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(LEADS_KEY) || "null");
      return Array.isArray(saved) && saved.length ? saved : seedLeads;
    } catch {
      return seedLeads;
    }
  });

  useEffect(() => {
    const syncLeads = () => {
      try {
        const saved = JSON.parse(localStorage.getItem(LEADS_KEY) || "null");
        if (Array.isArray(saved)) setLeads(saved);
      } catch {
        // ignore
      }
    };
    window.addEventListener("mlm_leads_updated", syncLeads);
    window.addEventListener("storage", syncLeads);
    return () => {
      window.removeEventListener("mlm_leads_updated", syncLeads);
      window.removeEventListener("storage", syncLeads);
    };
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(LEADS_KEY, JSON.stringify(leads));
    } catch {
      // ignore storage quota errors
    }
  }, [leads]);

  const handleLogin = async (e) => {
    e.preventDefault();
    setErr("");
    const digest = await hashText(pass);
    const valid = user.trim() === ADMIN_USER && digest === PASS_HASH;
    if (valid) {
      sessionStorage.setItem(SESSION_KEY, "1");
      setAuthed(true);
    } else {
      setErr("Invalid admin credentials. Access denied.");
    }
  };

  const logout = () => {
    sessionStorage.removeItem(SESSION_KEY);
    setAuthed(false);
    setUser("");
    setPass("");
  };

  const toggleStatus = useCallback((id) => {
    const order = ["New", "Contacted", "Converted"];
    setLeads((prev) =>
      prev.map((l) => (l.id === id ? { ...l, status: order[(order.indexOf(l.status) + 1) % order.length] } : l))
    );
  }, []);

  const removeLead = useCallback((id) => {
    setLeads((prev) => prev.filter((l) => l.id !== id));
  }, []);

  const { page: leadPage, totalPages: leadTotalPages, currentItems: pagedLeads, goTo: goLeadPage } = usePagination(leads, 8);
  const newLeadCount = useMemo(() => leads.filter((l) => l.status === "New").length, [leads]);

  if (!authed) {
    return (
      <div className="adm-login-wrap">
        <motion.form
          className="adm-login-card"
          onSubmit={handleLogin}
          initial={{ opacity: 0, y: 24, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.45 }}
        >
          <div className="adm-lock-ico"><FaLock /></div>
          <h2>Admin Access</h2>
          <p>Protected route · Authorized personnel only</p>

          {err && <div className="adm-err">{err}</div>}

          <label>
            <span>Username</span>
            <input
              required
              autoComplete="username"
              placeholder="Enter admin username"
              value={user}
              onChange={(e) => setUser(e.target.value)}
            />
          </label>

          <label>
            <span>Password</span>
            <div className="adm-pass-box">
              <input
                required
                type={showPass ? "text" : "password"}
                autoComplete="current-password"
                placeholder="Enter password"
                value={pass}
                onChange={(e) => setPass(e.target.value)}
              />
              <button type="button" onClick={() => setShowPass(!showPass)} aria-label="Toggle password">
                {showPass ? <FaEyeSlash /> : <FaEye />}
              </button>
            </div>
          </label>

          <button type="submit" className="btn btn-primary" style={{ width: "100%", justifyContent: "center" }}>
            Unlock Admin Panel
          </button>

          <button type="button" className="adm-back-link" onClick={onExit}>
            <FaArrowLeft /> Return to Website
          </button>
        </motion.form>
      </div>
    );
  }

  return (
    <div className="adm-shell">
      <aside className="adm-side">
        <div className="adm-brand">
          <img src="/logo.png" alt="MLM INDIA" />
          <span>Admin Panel</span>
        </div>

        <nav className="adm-nav">
          <button type="button" className={tab === "overview" ? "on" : ""} onClick={() => setTab("overview")}>
            <FaChartBar /> Overview
          </button>
          <button type="button" className={tab === "leads" ? "on" : ""} onClick={() => setTab("leads")}>
            <FaUsers /> Leads ({leads.length})
          </button>
          <button type="button" className={tab === "clients" ? "on" : ""} onClick={() => setTab("clients")}>
            <FaBuilding /> Clients &amp; Logos
          </button>
          <button type="button" className={tab === "pricing" ? "on" : ""} onClick={() => setTab("pricing")}>
            <FaRupeeSign /> Pricing &amp; Plans
          </button>
          <button type="button" className={tab === "settings" ? "on" : ""} onClick={() => setTab("settings")}>
            <FaSlidersH /> Website Settings
          </button>
        </nav>

        <div className="adm-side-foot">
          <button type="button" className="adm-btn-ghost" onClick={onExit}>
            <FaArrowLeft /> View Site
          </button>
          <button type="button" className="adm-btn-logout" onClick={logout}>
            <FaSignOutAlt /> Logout
          </button>
        </div>
      </aside>

      <main className="adm-main">
        <header className="adm-topbar">
          <div>
            <h1>
              {tab === "overview" && "Dashboard Overview"}
              {tab === "leads" && "Contact & Demo Leads"}
              {tab === "clients" && "Clients & Logo Redirects"}
              {tab === "pricing" && "Pricing & MLM Plans"}
              {tab === "settings" && "Website Settings"}
            </h1>
            <small>Logged in as <b>{ADMIN_USER}</b> · Protected Route</small>
          </div>
          <span className="adm-status-pill"><FaCheckCircle /> System Online</span>
        </header>

        {tab === "overview" && (
          <>
            <div className="adm-kpis">
              <div className="adm-kpi">
                <small>Total Leads ({newLeadCount} New)</small>
                <b>{leads.length}</b>
              </div>
              <div className="adm-kpi">
                <small>MLM Plans</small>
                <b>{plans.length}</b>
              </div>
              <div className="adm-kpi">
                <small>Live Demo Portals</small>
                <b>{liveDemos.length}</b>
              </div>
              <div className="adm-kpi">
                <small>Services Listed</small>
                <b>{servicesPageList.length}</b>
              </div>
            </div>

            <div className="adm-card">
              <h3>Recent Enquiries</h3>
              <div className="tbl-wrap" style={{ marginTop: 14 }}>
                <table>
                  <thead>
                    <tr><th>Name</th><th>Email</th><th>Phone</th><th>Message</th><th>Status</th></tr>
                  </thead>
                  <tbody>
                    {leads.slice(0, 5).map((l) => (
                      <tr key={l.id}>
                        <td><b>{l.name}</b></td>
                        <td>{l.email}</td>
                        <td>{l.phone || "—"}</td>
                        <td>{l.message}</td>
                        <td><span className={`adm-tag ${l.status.toLowerCase()}`}>{l.status}</span></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </>
        )}

        {tab === "leads" && (
          <div className="adm-card">
            <h3>All Submitted Leads (Footer Form + Demo Requests)</h3>
            <div className="tbl-wrap" style={{ marginTop: 14 }}>
              <table>
                <thead>
                  <tr><th>Name</th><th>Email</th><th>Phone</th><th>Message</th><th>Status</th><th>Action</th></tr>
                </thead>
                <tbody>
                  {pagedLeads.map((l) => (
                    <tr key={l.id}>
                      <td><b>{l.name}</b><br /><small style={{ color: "var(--muted)" }}>{l.date}</small></td>
                      <td>{l.email}</td>
                      <td>{l.phone || "—"}</td>
                      <td>{l.message}</td>
                      <td>
                        <button type="button" className={`adm-tag ${l.status.toLowerCase()}`} onClick={() => toggleStatus(l.id)} title="Click to change status">
                          {l.status}
                        </button>
                      </td>
                      <td>
                        <button type="button" className="adm-del" onClick={() => removeLead(l.id)} title="Delete lead">
                          <FaTrash />
                        </button>
                      </td>
                    </tr>
                  ))}
                  {leads.length === 0 && (
                    <tr><td colSpan={6} style={{ textAlign: "center", color: "var(--muted)" }}>No leads yet.</td></tr>
                  )}
                </tbody>
              </table>
            </div>
            {leadTotalPages > 1 && (
              <div className="pager">
                {Array.from({ length: leadTotalPages }).map((_, i) => (
                  <button key={i} type="button" className={i === leadPage ? "on" : ""} onClick={() => goLeadPage(i)}>
                    {i + 1}
                  </button>
                ))}
              </div>
            )}
          </div>
        )}

        {tab === "clients" && (
          <Suspense fallback={<div className="adm-card">Loading Clients Manager...</div>}>
            <ClientsManager />
          </Suspense>
        )}

        {tab === "pricing" && (
          <div className="adm-card">
            <h3>Active Pricing Packages</h3>
            <div className="tbl-wrap" style={{ marginTop: 14 }}>
              <table>
                <thead>
                  <tr><th>Package</th><th>Price</th><th>Features Count</th><th>Tag</th></tr>
                </thead>
                <tbody>
                  {pricingPlans.map((p) => (
                    <tr key={p.id}>
                      <td><b>{p.name}</b></td>
                      <td><b style={{ color: "var(--orange)" }}>{p.price}</b></td>
                      <td>{p.features.length} features</td>
                      <td>{p.popular || "Standard"}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {tab === "settings" && (
          <Suspense fallback={<div className="adm-card">Loading Website Settings...</div>}>
            <WebsiteSettings />
          </Suspense>
        )}
      </main>
    </div>
  );
}

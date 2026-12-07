import { useState, useCallback } from "react";
import { FaPlus, FaTrash, FaSave, FaUpload, FaCheckCircle, FaExternalLinkAlt } from "react-icons/fa";
import { loadSiteConfig, saveSiteConfig } from "../data/siteConfig.js";

export default function ClientsManager() {
  const [clients, setClients] = useState(() => loadSiteConfig().clients);
  const [saved, setSaved] = useState(false);

  const persist = useCallback((nextClients) => {
    const cfg = loadSiteConfig();
    saveSiteConfig({ ...cfg, clients: nextClients });
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  }, []);

  const handleSave = useCallback((e) => {
    e.preventDefault();
    persist(clients);
  }, [clients, persist]);

  const updateItem = useCallback((idx, field, value) => {
    setClients((prev) => prev.map((c, i) => (i === idx ? { ...c, [field]: value } : c)));
  }, []);

  const handleUpload = (idx, file) => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result !== "string") return;
      const img = new Image();
      img.onload = () => {
        const maxW = 420;
        const scale = img.width > maxW ? maxW / img.width : 1;
        const canvas = document.createElement("canvas");
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
        const ctx = canvas.getContext("2d");
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        const dataUrl = canvas.toDataURL("image/png");
        const next = clients.map((c, i) => (i === idx ? { ...c, logo: dataUrl } : c));
        setClients(next);
        persist(next);
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  };

  const addClient = () => {
    setClients((prev) => [
      ...prev,
      { name: "New Client", logo: "/logo.png", url: "https://" },
    ]);
  };

  const removeClient = (idx) => {
    const next = clients.filter((_, i) => i !== idx);
    setClients(next);
    persist(next);
  };

  return (
    <form className="ws-wrap" onSubmit={handleSave}>
      <div className="ws-head">
        <div>
          <h3 style={{ fontSize: "1.1rem" }}>Manage Client Logos &amp; Website Redirect Links</h3>
          <small style={{ color: "var(--muted)" }}>
            Clicking any client logo on the website will redirect users to its configured Website URL.
          </small>
        </div>

        <div className="ws-actions">
          {saved && <span className="ws-saved"><FaCheckCircle /> Saved Live!</span>}
          <button type="button" className="ws-add-btn" onClick={addClient}>
            <FaPlus /> Add Client
          </button>
          <button type="submit" className="btn btn-primary btn-sm">
            <FaSave /> Save Clients
          </button>
        </div>
      </div>

      <div className="ws-fields g2">
        {clients.map((c, idx) => (
          <div className="adm-card cl-mgr-card" key={idx}>
            <div className="cl-mgr-top">
              <div className="cl-mgr-preview">
                <img src={c.logo} alt={c.name} />
              </div>
              <div className="cl-mgr-actions">
                <label className="ws-add-btn" style={{ cursor: "pointer" }}>
                  <FaUpload /> Upload Logo
                  <input
                    type="file"
                    accept="image/*"
                    style={{ display: "none" }}
                    onChange={(e) => handleUpload(idx, e.target.files?.[0])}
                  />
                </label>
                {c.url && (
                  <a href={c.url} target="_blank" rel="noreferrer" className="cl-visit-link" title="Test link">
                    <FaExternalLinkAlt />
                  </a>
                )}
                <button type="button" className="adm-del" onClick={() => removeClient(idx)} title="Delete client">
                  <FaTrash />
                </button>
              </div>
            </div>

            <label>
              <span>Company Name</span>
              <input
                required
                value={c.name}
                onChange={(e) => updateItem(idx, "name", e.target.value)}
              />
            </label>

            <label>
              <span>Website Redirect URL (opens on logo click)</span>
              <input
                type="url"
                placeholder="https://example.com/"
                value={c.url || ""}
                onChange={(e) => updateItem(idx, "url", e.target.value)}
              />
            </label>

            <label>
              <span>Logo Image Path or URL (or use Upload Logo above)</span>
              <input
                required
                value={c.logo}
                onChange={(e) => updateItem(idx, "logo", e.target.value)}
              />
            </label>
          </div>
        ))}
      </div>
    </form>
  );
}

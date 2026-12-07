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

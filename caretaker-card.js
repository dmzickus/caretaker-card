// Caretaker card: shows the Health Check score and what Caretaker is doing, with a button to open it.
// Reads sensor.caretaker_status and sensor.health_check_score (published by the HA Health Check app).
// Plain custom element, no build step, no dependencies.
const STATUS = {
  idle: ["Idle", "#6e6e73"], looking: ["Looking into it\u2026", "#0b6bcb"], waiting_for_you: ["Waiting for your approval", "#bc4c00"],
  working: ["Working\u2026", "#0b6bcb"], done: ["All done", "#1a7f37"], failed: ["Needs a look", "#cf222e"], chatting: ["Answered you", "#0b6bcb"],
};
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

class CaretakerCard extends HTMLElement {
  setConfig(config) {
    this._config = { status_entity: "sensor.caretaker_status", score_entity: "sensor.health_check_score",
      app_path: "/991a8bc5_ha_healthcheck/ingress", title: "Caretaker", ...config };
    if (!this.shadowRoot) this.attachShadow({ mode: "open" });
  }

  set hass(hass) {
    const c = this._config;
    const st = hass.states[c.status_entity];
    const sc = hass.states[c.score_entity];
    const key = `${st?.state}|${st?.last_updated}|${sc?.state}`;
    if (key === this._key) return;
    this._key = key;
    const [label, color] = STATUS[st?.state] || (st ? [st.state, "#6e6e73"] : ["Not set up", "#6e6e73"]);
    const a = st?.attributes || {};
    const score = sc && !isNaN(Number(sc.state)) ? Number(sc.state) : null;
    const ring = score === null ? "#c7c7cc" : score >= 80 ? "#1a7f37" : score >= 50 ? "#bc4c00" : "#cf222e";
    const extra = [a.pending_steps ? `${a.pending_steps} step${a.pending_steps === 1 ? "" : "s"} to approve` : "",
      a.needs_you ? `${a.needs_you} thing${a.needs_you === 1 ? "" : "s"} for you to do` : ""].filter(Boolean).join(" \u00b7 ");
    this.shadowRoot.innerHTML = `<style>
      ha-card{padding:16px;display:flex;gap:16px;align-items:center}
      .score{width:64px;height:64px;border-radius:50%;border:6px solid ${ring};display:flex;align-items:center;justify-content:center;
        font-size:20px;font-weight:600;flex:none;box-sizing:border-box}
      .body{flex:1;min-width:0}.title{font-weight:600}.status{color:${color};margin:2px 0}
      .summary{color:var(--secondary-text-color);font-size:13px;overflow:hidden;text-overflow:ellipsis;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical}
      a{color:var(--primary-color);text-decoration:none;font-size:14px}</style>
      <ha-card><div class="score" title="Health Check score">${score ?? "\u2013"}</div>
      <div class="body"><div class="title">${esc(c.title)}</div><div class="status">${esc(label)}${extra ? ` \u00b7 ${esc(extra)}` : ""}</div>
      ${a.summary ? `<div class="summary">${esc(a.summary)}</div>` : ""}
      <a href="${esc(c.app_path)}">Open Caretaker \u2192</a></div></ha-card>`;
  }

  getCardSize() { return 2; }
  static getStubConfig() { return {}; }
}

customElements.define("caretaker-card", CaretakerCard);
window.customCards = window.customCards || [];
window.customCards.push({ type: "caretaker-card", name: "Caretaker", description: "Health Check score and what Caretaker is doing." });

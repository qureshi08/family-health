(function () {
  const D = window.HEALTH_DATA;
  const $ = (s, el = document) => el.querySelector(s);
  const num = (v) => (typeof v === "number" && Math.abs(v) >= 1000 ? v.toLocaleString("en-US") : v);
  const esc = (s) => String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const fmtDate = (d) => new Date(d + "T00:00:00").toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
  const LOG_KEY = "familyHealth.homeLog.v1";

  let state = { person: location.hash.slice(1).split("/")[0] || "family", tab: location.hash.split("/")[1] || "overview" };

  // ---------- home log (localStorage) ----------
  const loadLog = () => { try { return JSON.parse(localStorage.getItem(LOG_KEY)) || []; } catch { return []; } };
  const saveLog = (l) => localStorage.setItem(LOG_KEY, JSON.stringify(l));

  function vitalsFor(pid) {
    const p = D.people.find((x) => x.id === pid);
    const home = loadLog().filter((x) => x.person === pid).map((x) => ({ ...x, source: "Home" }));
    return [...(p.vitals || []), ...home].sort((a, b) => (a.date + (a.time || "")).localeCompare(b.date + (b.time || "")));
  }
  const labsFor = (pid) => D.labs.filter((l) => l.person === pid).sort((a, b) => a.date.localeCompare(b.date));

  // ---------- charts ----------
  function lineChart(points, opts = {}) {
    // points: [{x: dateStr, y, y2?, flag?}]
    if (!points.length) return '<p class="empty">No readings yet.</p>';
    const W = 520, H = 170, P = { l: 40, r: 12, t: 12, b: 26 };
    const xs = points.map((p) => new Date(p.x).getTime());
    let ys = points.flatMap((p) => [p.y, p.y2].filter((v) => v != null));
    if (opts.lo != null) ys.push(opts.lo); if (opts.hi != null) ys.push(opts.hi);
    let yMin = Math.min(...ys), yMax = Math.max(...ys);
    const pad = (yMax - yMin) * 0.15 || Math.abs(yMax) * 0.1 || 1; yMin -= pad; yMax += pad;
    let xMin = Math.min(...xs), xMax = Math.max(...xs); if (xMin === xMax) { xMin -= 864e5 * 3; xMax += 864e5 * 3; }
    const X = (t) => P.l + ((t - xMin) / (xMax - xMin)) * (W - P.l - P.r);
    const Y = (v) => P.t + (1 - (v - yMin) / (yMax - yMin)) * (H - P.t - P.b);
    let s = `<svg class="chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(opts.label || "trend")}">`;
    if (opts.lo != null && opts.hi != null) s += `<rect class="band" x="${P.l}" width="${W - P.l - P.r}" y="${Y(opts.hi)}" height="${Y(opts.lo) - Y(opts.hi)}"/>`;
    s += `<line class="axis" x1="${P.l}" x2="${W - P.r}" y1="${H - P.b}" y2="${H - P.b}"/>`;
    [yMin + pad, (yMin + yMax) / 2, yMax - pad].forEach((v) => (s += `<text x="${P.l - 6}" y="${Y(v) + 4}" text-anchor="end">${+v.toFixed(1)}</text>`));
    const uniq = [...new Set(points.map((p) => p.x))];
    uniq.slice(0, 8).forEach((d) => (s += `<text x="${X(new Date(d).getTime())}" y="${H - 8}" text-anchor="middle">${esc(fmtDate(d.slice(0, 10)).replace(/ \d{4}$/, ""))}</text>`));
    const path = (key, cls) => {
      const pts = points.filter((p) => p[key] != null);
      if (pts.length > 1) s += `<polyline class="${cls}" points="${pts.map((p) => X(new Date(p.x).getTime()) + "," + Y(p[key])).join(" ")}"/>`;
    };
    path("y", "line"); path("y2", "line2");
    points.forEach((p) => {
      const cx = X(new Date(p.x).getTime());
      s += `<circle class="dot ${p.flag || ""}" cx="${cx}" cy="${Y(p.y)}" r="4"><title>${esc(p.x)}: ${p.y}</title></circle>`;
      if (p.y2 != null) s += `<circle class="dot2" cx="${cx}" cy="${Y(p.y2)}" r="4"><title>${esc(p.x)}: ${p.y2}</title></circle>`;
    });
    return s + "</svg>";
  }

  // ---------- views ----------
  function nav() {
    const items = [{ id: "family", name: "Family" }, ...D.people.map((p) => ({ id: p.id, name: `${p.relation} · ${p.name.split(" ")[0]}` }))];
    $("#people").innerHTML = items.map((i) => `<button data-p="${i.id}" class="${state.person === i.id ? "on" : ""}">${esc(i.name)}</button>`).join("");
  }

  function familyView() {
    return `<h1>Family overview</h1><p class="sub">Last updated ${fmtDate(D.updated)}</p>
    <div class="grid">${D.people.map((p) => {
      const v = vitalsFor(p.id).filter((x) => x.type === "bp").pop();
      const labs = labsFor(p.id);
      const abnormal = latestLabs(labs).filter((l) => l.flag);
      return `<div class="card"><h2>${esc(p.name)} <span class="sub">· ${esc(p.relation)}, ${p.ageAt.age}y</span></h2>
        <p><b>Last BP:</b> ${v ? `${v.sys}/${v.dia} mmHg (${fmtDate(v.date)})` : "—"}<br>
        <b>Medicines:</b> ${p.medications.length} · <b>Conditions:</b> ${p.conditions.filter((c) => c.status !== "note").length}</p>
        <h3>Needs attention</h3>
        ${abnormal.length ? `<ul class="clean">${abnormal.map((l) => `<li>${esc(l.test)}: <b>${esc(num(l.value))} ${esc(l.unit || "")}</b> <span class="pill ${l.flag}">${l.flag === "H" ? "High" : "Low"}</span> <span class="sub">ref ${esc(l.range || "")}</span></li>`).join("")}</ul>` : '<p class="empty">No abnormal lab values on file.</p>'}
        <p><button class="btn ghost" data-p="${p.id}">Open profile →</button></p></div>`;
    }).join("")}</div>
    <h3>All events</h3><div class="card">${timeline(null)}</div>`;
  }

  function latestLabs(labs) {
    const m = new Map(); labs.forEach((l) => m.set(l.panel + "|" + l.test, l)); return [...m.values()];
  }

  function personView(p) {
    const tabs = [["overview", "Overview"], ["meds", "Medicines"], ["labs", "Lab results"], ["trends", "Trends"], ["visits", "Visits & prescriptions"], ["log", "Home log"], ["timeline", "Timeline"]];
    const head = `<h1>${esc(p.name)}</h1><p class="sub">${esc(p.relation)} · ${p.sex === "M" ? "Male" : "Female"} · ${p.ageAt.age} years (as of ${fmtDate(p.ageAt.date)})${p.altNames ? ` · also recorded as ${esc(p.altNames.join(", "))}` : ""}</p>
      <div class="tabs">${tabs.map(([id, n]) => `<button data-t="${id}" class="${state.tab === id ? "on" : ""}">${n}</button>`).join("")}</div>`;
    const body = { overview, meds, labsTab, trends, visits, log, timeline: () => `<div class="card">${timeline(p.id)}</div>` }[state.tab === "labs" ? "labsTab" : state.tab] || overview;
    return head + body(p);
  }

  function overview(p) {
    const vit = vitalsFor(p.id);
    const bp = vit.filter((x) => x.type === "bp").pop();
    const wt = vit.filter((x) => x.type === "weight").pop();
    const sug = vit.filter((x) => x.type === "sugar").pop();
    const labs = labsFor(p.id);
    const hba1c = labs.filter((l) => /hba1c/i.test(l.test)).pop();
    const kpi = (l, v, s) => `<div class="kpi"><div class="l">${l}</div><div class="v">${v}</div><div class="l">${s || ""}</div></div>`;
    return `<div class="kpis">
      ${kpi("Blood pressure", bp ? `${bp.sys}/${bp.dia}` : "—", bp ? `${fmtDate(bp.date)} · ${esc(bp.source)}` : "")}
      ${kpi("HbA1c", hba1c ? `${hba1c.value}%` : "—", hba1c ? fmtDate(hba1c.date) : "awaiting result")}
      ${kpi("Blood sugar", sug ? `${sug.value}` : "—", sug ? `${esc(sug.context || "")} · ${fmtDate(sug.date)}` : "log at home")}
      ${kpi("Weight", wt ? `${wt.value} kg` : "—", wt ? fmtDate(wt.date) : "")}
    </div>
    <div class="grid">
      <div class="card"><h2>Conditions</h2><ul class="clean">${p.conditions.map((c) => `<li>${esc(c.name)} ${c.status === "suspected" ? '<span class="pill verify">suspected</span>' : c.status === "note" ? '<span class="pill info">note</span>' : ""}${c.verify ? ' <span class="pill verify">verify</span>' : ""}</li>`).join("")}</ul></div>
      <div class="card"><h2>Current medicines</h2><ul class="clean">${p.medications.map((m) => `<li><b>${esc(m.name)}</b> — ${esc(m.dose)}<br><span class="sub">${esc(m.for)}</span></li>`).join("")}</ul></div>
      <div class="card"><h2>Abnormal lab values</h2>${(() => { const a = latestLabs(labs).filter((l) => l.flag); return a.length ? `<ul class="clean">${a.map((l) => `<li>${esc(l.test)}: <b>${esc(num(l.value))} ${esc(l.unit || "")}</b> <span class="pill ${l.flag}">${l.flag === "H" ? "High" : "Low"}</span><br><span class="sub">Normal ${esc(l.range || "—")} · ${fmtDate(l.date)}</span></li>`).join("")}</ul>` : labs.length ? '<p class="empty">All results in range.</p>' : '<p class="empty">No lab results yet.</p>'; })()}</div>
    </div>`;
  }

  function meds(p) {
    return `<div class="card"><table><thead><tr><th>Medicine</th><th>Contains</th><th>For</th><th>How to take</th><th>Since</th></tr></thead><tbody>
      ${p.medications.map((m) => `<tr><td><b>${esc(m.name)}</b>${m.verify ? ' <span class="pill verify">check box</span>' : ""}</td><td>${esc(m.generic)}</td><td>${esc(m.for)}</td><td>${esc(m.dose)}</td><td>${fmtDate(m.start)}</td></tr>`).join("")}
    </tbody></table><p class="note">“Check box” means the name or dose was read from handwriting: compare with the medicine strip and correct <code>data.js</code>.</p></div>`;
  }

  function labsTab(p) {
    const labs = labsFor(p.id);
    if (!labs.length) return notesCard(p.id) + `<div class="card"><p class="empty">No lab results on file yet.</p>${orderList(p.id)}</div>`;
    const dates = [...new Set(labs.map((l) => l.date))].sort().reverse();
    const panels = [...new Set(labs.map((l) => l.panel))];
    return panels.map((pan) => {
      const tests = [...new Set(labs.filter((l) => l.panel === pan).map((l) => l.test))];
      return `<div class="card" style="margin-bottom:16px"><h2>${esc(pan)}</h2><div style="overflow-x:auto"><table><thead><tr><th>Test</th>${dates.map((d) => `<th>${fmtDate(d)}</th>`).join("")}<th>Normal range</th></tr></thead><tbody>
      ${tests.map((t) => {
        const rows = labs.filter((l) => l.panel === pan && l.test === t);
        const last = rows[rows.length - 1];
        return `<tr class="${last.flag || ""}"><td>${esc(t)}</td>${dates.map((d) => { const r = rows.find((x) => x.date === d); return `<td class="num">${r ? `${esc(num(r.value))} <span class="sub">${esc(r.unit || "")}</span>${r.flag ? ` <span class="pill ${r.flag}">${r.flag}</span>` : ""}` : "—"}</td>`; }).join("")}<td class="sub">${esc(last.range || "")}</td></tr>`;
      }).join("")}</tbody></table></div></div>`;
    }).join("") + notesCard(p.id) + `<div class="card">${orderList(p.id)}</div>`;
  }

  function notesFor(pid) { return ((D.labTable[pid] || {}).notes || []).slice().sort((a, b) => b.date.localeCompare(a.date)); }
  function notesCard(pid) {
    const n = notesFor(pid);
    return n.length ? `<div class="card" style="margin-bottom:16px"><h2>Report comments, ECG & pending</h2><ul class="clean">${n.map((x) => `<li><span class="pill info">${esc(x.panel)}</span> <span class="sub">${fmtDate(x.date)}</span><br>${esc(x.text)}</li>`).join("")}</ul></div>` : "";
  }

  function orderList(pid) {
    const o = D.orders.filter((x) => x.person === pid);
    return o.length ? `<h3>Lab visits</h3><ul class="clean">${o.map((x) => `<li>${fmtDate(x.date)} — ${esc(x.lab)} · invoice ${esc(x.invoice)} · <a href="${esc(x.portal)}" target="_blank" rel="noopener">reports portal</a></li>`).join("")}</ul>` : "";
  }

  function trends(p) {
    const vit = vitalsFor(p.id);
    const bp = vit.filter((x) => x.type === "bp").map((x) => ({ x: x.date + (x.time ? "T" + x.time : ""), y: x.sys, y2: x.dia }));
    const sug = vit.filter((x) => x.type === "sugar").map((x) => ({ x: x.date + (x.time ? "T" + x.time : ""), y: +x.value }));
    const wt = vit.filter((x) => x.type === "weight").map((x) => ({ x: x.date, y: +x.value }));
    const labs = labsFor(p.id).filter((l) => typeof l.value === "number");
    const tests = [...new Set(labs.map((l) => l.test))];
    const range = (r) => { const m = String(r || "").match(/([\d.]+)\s*[-–]\s*([\d.]+)/); return m ? { lo: +m[1], hi: +m[2] } : {}; };
    let out = `<div class="grid">
      <div class="card"><h2>Blood pressure <span class="sub">(blue systolic, amber diastolic)</span></h2>${lineChart(bp, { lo: 80, hi: 130, label: "BP" })}</div>
      <div class="card"><h2>Blood sugar (mg/dL)</h2>${lineChart(sug, { lo: 80, hi: 180, label: "Sugar" })}</div>
      <div class="card"><h2>Weight (kg)</h2>${lineChart(wt, { label: "Weight" })}</div></div>`;
    if (tests.length) {
      out += `<h3>Lab trends</h3><div class="grid">${tests.map((t) => {
        const rows = labs.filter((l) => l.test === t);
        const r = range(rows[rows.length - 1].range);
        return `<div class="card"><h2>${esc(t)} <span class="sub">${esc(rows[0].unit || "")}</span></h2>${lineChart(rows.map((l) => ({ x: l.date, y: parseFloat(l.value), flag: l.flag })), { ...r, label: t })}</div>`;
      }).join("")}</div>`;
    }
    return out + '<p class="note">Green band = target / normal range. Trends fill in as more readings and lab reports are added.</p>';
  }

  function visits(p) {
    return p.visits.slice().reverse().map((v) => `<div class="card" style="margin-bottom:16px">
      <h2>${fmtDate(v.date)} — ${esc(v.doctor)}</h2><p class="sub">${esc(v.place)}${v.note ? "<br>" + esc(v.note) : ""}</p>
      <div class="grid"><div><h3>Complaints / diagnosis</h3><ul>${v.complaints.map((c) => `<li>${esc(c)}</li>`).join("")}</ul>
      <h3>Findings</h3><ul>${v.findings.map((c) => `<li>${esc(c)}</li>`).join("")}</ul></div>
      <div><h3>Tests advised</h3><ul>${v.testsOrdered.map((c) => `<li>${esc(c)}</li>`).join("")}</ul></div></div>
      <h3>Prescription scans</h3><div class="scans">${v.scans.map((s, i) => `<img src="${esc(s)}" alt="Prescription page ${i + 1}" loading="lazy" data-rot="${(v.rotate || [])[i] || 0}" style="transform:rotate(${(v.rotate || [])[i] || 0}deg)">`).join("")}</div></div>`).join("");
  }

  function log(p) {
    const entries = loadLog().filter((x) => x.person === p.id).sort((a, b) => (b.date + b.time).localeCompare(a.date + a.time));
    const today = new Date().toISOString().slice(0, 10);
    return `<div class="card"><h2>Add a home reading</h2>
      <form class="log" id="logForm">
        <label>Type<select name="type"><option value="bp">Blood pressure</option><option value="sugar">Blood sugar</option><option value="weight">Weight</option></select></label>
        <label>Date<input type="date" name="date" value="${today}" required></label>
        <label>Time<input type="time" name="time" value="${new Date().toTimeString().slice(0, 5)}"></label>
        <label class="f-bp">Systolic<input type="number" name="sys" min="60" max="260"></label>
        <label class="f-bp">Diastolic<input type="number" name="dia" min="30" max="160"></label>
        <label class="f-val" hidden>Value<input type="number" step="0.1" name="value"></label>
        <label class="f-sugar" hidden>When<select name="context"><option>Fasting</option><option>Before meal</option><option>2h after meal</option><option>Random</option><option>Bedtime</option></select></label>
        <button class="btn">Save</button>
      </form>
      <p class="note">Home readings are saved in this browser only. Use Export to back them up or move them to another phone.</p>
      <p><button class="btn ghost" id="exp">Export JSON</button> <label class="btn ghost">Import JSON<input type="file" id="imp" accept=".json" hidden></label></p></div>
      <div class="card" style="margin-top:16px"><h2>Readings</h2>${entries.length ? `<table><thead><tr><th>Date</th><th>Type</th><th>Reading</th><th></th></tr></thead><tbody>${entries.map((e) => `<tr><td>${fmtDate(e.date)} ${esc(e.time || "")}</td><td>${e.type}</td><td class="num">${e.type === "bp" ? `${e.sys}/${e.dia} mmHg` : e.type === "sugar" ? `${e.value} mg/dL <span class="sub">${esc(e.context)}</span>` : `${e.value} kg`}</td><td><button class="btn ghost" data-del="${e.id}">Delete</button></td></tr>`).join("")}</tbody></table>` : '<p class="empty">No home readings yet.</p>'}</div>`;
  }

  function timeline(pid) {
    const ev = [];
    const who = (id) => D.people.find((p) => p.id === id);
    D.people.filter((p) => !pid || p.id === pid).forEach((p) => {
      p.visits.forEach((v) => ev.push({ date: v.date, who: p, title: `Doctor visit — ${v.doctor}`, text: v.complaints.join(" · ") + (v.findings.length ? " | " + v.findings.join(", ") : "") }));
      p.medications.forEach((m) => ev.push({ date: m.start, who: p, title: `Started ${m.name}`, text: m.dose }));
    });
    D.orders.filter((o) => !pid || o.person === pid).forEach((o) => ev.push({ date: o.date, who: who(o.person), title: `Lab tests — ${o.lab}`, text: `Invoice ${o.invoice}` }));
    const byDate = {};
    D.labs.filter((l) => !pid || l.person === pid).forEach((l) => { const k = l.person + l.date; (byDate[k] = byDate[k] || { date: l.date, who: who(l.person), n: 0, ab: [] }); byDate[k].n++; if (l.flag) byDate[k].ab.push(`${l.test} ${l.flag === "H" ? "↑" : "↓"}`); });
    Object.values(byDate).forEach((b) => ev.push({ date: b.date, who: b.who, title: `Lab results (${b.n} values)`, text: b.ab.length ? "Abnormal: " + b.ab.join(", ") : "All in range" }));
    // group medication starts per person/date
    const grouped = []; const seen = {};
    ev.forEach((e) => { if (e.title.startsWith("Started ")) { const k = e.who.id + e.date; if (!seen[k]) { seen[k] = { date: e.date, who: e.who, title: "Medicines prescribed", text: [] }; grouped.push(seen[k]); } seen[k].text.push(e.title.slice(8)); } else grouped.push(e); });
    grouped.forEach((g) => Array.isArray(g.text) && (g.text = g.text.join(", ")));
    grouped.sort((a, b) => b.date.localeCompare(a.date));
    return `<div class="timeline">${grouped.map((e) => `<div class="tl"><div class="d">${fmtDate(e.date)}${pid ? "" : ` · ${esc(e.who.relation)}`}</div><b>${esc(e.title)}</b><div>${esc(e.text)}</div></div>`).join("")}</div>`;
  }

  // ---------- render & events ----------
  function render() {
    nav();
    const p = D.people.find((x) => x.id === state.person);
    $("#app").innerHTML = p ? personView(p) : familyView();
    const f = $("#logForm"); if (f) bindForm(f);
  }

  function bindForm(f) {
    const sync = () => {
      const t = f.type.value;
      f.querySelectorAll(".f-bp").forEach((e) => (e.hidden = t !== "bp"));
      f.querySelector(".f-val").hidden = t === "bp";
      f.querySelector(".f-sugar").hidden = t !== "sugar";
    };
    f.type.onchange = sync; sync();
    f.onsubmit = (e) => {
      e.preventDefault();
      const t = f.type.value, l = loadLog();
      const rec = { id: Date.now().toString(36), person: state.person, type: t, date: f.date.value, time: f.time.value };
      if (t === "bp") { if (!f.sys.value || !f.dia.value) return; rec.sys = +f.sys.value; rec.dia = +f.dia.value; }
      else { if (!f.value.value) return; rec.value = +f.value.value; if (t === "sugar") rec.context = f.context.value; else rec.unit = "kg"; }
      l.push(rec); saveLog(l); render();
    };
    $("#exp").onclick = () => {
      const a = document.createElement("a");
      a.href = URL.createObjectURL(new Blob([JSON.stringify(loadLog(), null, 2)], { type: "application/json" }));
      a.download = `home-readings-${new Date().toISOString().slice(0, 10)}.json`; a.click();
    };
    $("#imp").onchange = async (e) => {
      const file = e.target.files[0]; if (!file) return;
      try { const inc = JSON.parse(await file.text()); const cur = loadLog(); const ids = new Set(cur.map((x) => x.id)); saveLog([...cur, ...inc.filter((x) => !ids.has(x.id))]); render(); } catch { alert("Not a valid export file."); }
    };
  }

  document.addEventListener("click", (e) => {
    const b = e.target.closest("[data-p],[data-t],[data-del]");
    if (b?.dataset.p) { state = { person: b.dataset.p, tab: "overview" }; }
    else if (b?.dataset.t) { state.tab = b.dataset.t; }
    else if (b?.dataset.del) { if (confirm("Delete this reading?")) saveLog(loadLog().filter((x) => x.id !== b.dataset.del)); }
    else if (e.target.matches(".scans img")) { const lb = $("#lightbox"); const img = $("img", lb); img.src = e.target.src; img.style.transform = `rotate(${e.target.dataset.rot}deg)`; lb.hidden = false; return; }
    else if (e.target.closest("#lightbox")) { $("#lightbox").hidden = true; return; }
    else return;
    history.replaceState(null, "", "#" + state.person + (state.person !== "family" ? "/" + state.tab : ""));
    render(); window.scrollTo(0, 0);
  });

  render();
})();

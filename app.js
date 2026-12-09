{
  const H = window.HEALTH;
  const $ = (s, el = document) => el.querySelector(s);
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const parse = (d) => { const [y, m, dd] = d.split("-").map(Number); return new Date(y, m - 1, dd); };
  const date = (d, opt = "long") => parse(d).toLocaleDateString("en-GB", opt === "short" ? { day: "numeric", month: "short" } : { day: "numeric", month: "long", year: "numeric" });
  const dpOf = (range) => Math.max(0, ...(String(range).match(/\d+\.\d+/g) || []).map((x) => x.split(".")[1].length));
  const fmt = (v, dp = 0) => typeof v !== "number" ? v : Math.abs(v) >= 1000 ? v.toLocaleString("en-US") : v.toFixed(Math.max(dp, (String(v).split(".")[1] || "").length));
  const pct = (v, a, b) => Math.max(0, Math.min(100, ((v - a) / (b - a)) * 100));
  const SLOTS = [
    ["Morning", "With or before breakfast"],
    ["Afternoon", "Around lunch"],
    ["Night", "With dinner"],
    ["When needed", "Only if required"]
  ];

  let pid = H.people[0].id, mode = "family";
  function readHash() {
    const [id, m] = location.hash.slice(1).split("-");
    if (H.people.some((p) => p.id === id)) pid = id;
    mode = m === "doctor" ? "doctor" : "family";
  }
  readHash();
  const setHash = () => history.replaceState(null, "", "#" + pid + (mode === "doctor" ? "-doctor" : ""));

  const findRow = (p, name) => { for (const g of p.results) for (const r of g.rows) if (r[0] === name) return r; return null; };
  const isOut = (v, lo, hi) => typeof v === "number" && ((hi != null && v > hi) || (lo != null && v < lo));

  // ---------- range chart ----------
  function chartRow(p, k) {
    const label = k.label || k.ref;
    if (k.pending) {
      return `<div class="row"><div class="rl"><b>${esc(label)}</b><span>Awaiting result</span></div>
        <div class="bar"><div class="pend">${esc(k.pending)}</div></div><div class="rv"><b>—</b></div></div>`;
    }
    if (k.scale) {
      const on = k.value > k.normal;
      return `<div class="row"><div class="rl"><b>${esc(label)}</b><span>Normal: ${esc(k.scale[k.normal])}</span></div>
        <div class="bar"><div class="steps">${k.scale.map((s, i) => `<s class="${i === k.value ? (on ? "on" : "nm") : i === k.normal ? "nm" : ""}">${esc(s)}</s>`).join("")}</div></div>
        <div class="rv ${on ? "out" : ""}"><b>${esc(k.show)}</b><span>${date(k.date, "short")}</span></div></div>`;
    }
    const r = k.ref ? findRow(p, k.ref) : null;
    const unit = k.unit ?? (r ? r[2] : "");
    const lo = k.lo ?? (r ? r[5] : null), hi = k.hi ?? (r ? r[6] : null);
    const pts = k.points || (r ? r[4] : {});
    const dp = r ? dpOf(r[3]) : 0;
    const ds = Object.keys(pts).sort();
    const last = ds[ds.length - 1], first = ds[0];
    const v = pts[last], out = isOut(v, lo, hi);
    const a = k.min, b = k.max;
    const zl = pct(lo ?? a, a, b), zr = pct(hi ?? b, a, b);
    let bar = `<div class="tr"></div><div class="ok ${lo == null ? "open-l" : ""} ${hi == null ? "open-r" : ""}" style="left:${zl}%;width:${zr - zl}%"></div>`;
    if (k.mark != null) bar += `<div class="mk" style="left:${pct(k.mark, a, b)}%" title="${esc(k.markLabel || "")}"></div>`;
    if (ds.length > 1) {
      const x1 = pct(pts[first], a, b), x2 = pct(v, a, b);
      bar += `<div class="ln" style="left:${Math.min(x1, x2)}%;width:${Math.abs(x2 - x1)}%"></div><div class="pt old" style="left:${x1}%" title="${date(first, "short")}: ${esc(fmt(pts[first], dp))}"></div>`;
    }
    bar += `<div class="pt ${out ? "out" : ""}" style="left:${pct(v, a, b)}%" title="${date(last, "short")}: ${esc(fmt(v, dp))}"></div>`;
    const was = ds.length > 1 ? `was ${fmt(pts[first], dp)} in ${parse(first).toLocaleDateString("en-GB", { month: "short" })}` : date(last, "short");
    const sub = r && r[1] ? r[1] : k.sub || "";
    return `<div class="row"><div class="rl"><b>${esc(label)}</b><span>${esc(sub)}</span></div><div class="bar">${bar}</div>
      <div class="rv ${out ? "out" : ""}"><b>${esc(k.show || fmt(v, dp))}</b> <small>${esc(unit)}</small><span>${esc(was)}</span></div></div>`;
  }

  function overview(p) {
    const hasMark = p.key.some((k) => k.mark != null);
    const hasOld = p.key.some((k) => { const r = k.ref && findRow(p, k.ref); return r && Object.keys(r[4]).length > 1; });
    return `<section id="overview">
      <h2>${esc(p.headline)}</h2><p class="lede">Each result sits on its own scale. Green zones are the reference ranges printed on the lab report.</p>
      <div class="over">
        <div><div class="chart">${p.key.map((k) => chartRow(p, k)).join("")}</div>
          <div class="legend"><span><i class="z"></i>Normal range</span><span><i></i>Latest</span><span><i class="r"></i>Out of range</span>${hasOld ? '<span><i class="o"></i>Earlier result</span>' : ""}${p.key.some((k) => k.rangeNote) ? '<span>Blood pressure zone (90–140) is a commonly used limit, not a lab range</span>' : ""}${hasMark ? '<span><i class="d"></i>Treatment goal</span>' : ""}</div></div>
        <div class="find"><h3>What the documents say</h3><ul>
          ${p.summary.filter((s) => s.status !== "wait").map((s) => `<li><b>${esc(s.area)}:</b> <span class="v ${s.status === "bad" ? "out" : ""}">${esc(s.value)}</span><p>${esc(s.text)}</p></li>`).join("")}
        </ul>
        ${p.pending?.length ? `<div class="waitbox"><b>Still waiting for</b><ul>${p.pending.map((x) => `<li>${esc(x.test)}, due ${esc(x.due)}</li>`).join("")}</ul></div>` : ""}
        </div>
      </div></section>`;
  }

  function medicines(p) {
    const slots = SLOTS.map(([name, sub]) => {
      const list = p.medicines.filter((m) => (name === "When needed" ? !m.when.length : m.when.includes(name)));
      if (!list.length) return "";
      return `<div class="slot"><h3>${name}<span>${sub}</span></h3><div>${list.map((m) =>
        `<div class="med"><div><b>${esc(m.name)}</b>${m.sure ? "" : '<em class="unc">Name not clear on prescription</em>'}<small>${esc(m.what || "Contents not confirmed")}</small></div><div>${esc(m.note)}<small>${m.for === "Not confirmed" ? "Purpose not confirmed, ask the doctor" : "For " + esc(m.for.toLowerCase())}</small></div></div>`).join("")}</div></div>`;
    }).join("");
    return `<section id="medicines"><h2>Medicines</h2><p class="lede">${p.medicines.length} medicines on the handwritten prescription from ${esc(p.visits[0].doctor)}, ${date(p.visits[0].date)}. Names and timings were read from handwriting; check any marked unclear against the strip or with the pharmacist.</p>${slots}</section>`;
  }

  function reports(p) {
    return `<section id="reports"><h2>Original reports and prescriptions</h2><p class="lede">Open any document to read every page as issued.</p>
      <div class="docs">${p.documents.map((d, i) => `<button class="doc" type="button" data-doc="${i}">
        <div class="paper" style="background-image:url('${esc(d.pages[0])}')"></div>
        <b>${esc(d.title)}</b><span>${date(d.date)}</span><span>${esc(d.by)}, ${d.pages.length} page${d.pages.length > 1 ? "s" : ""}</span></button>`).join("")}</div></section>`;
  }

  function results(p) {
    return `<section id="results"><h2>All test results</h2><p class="lede">Every value from the lab reports, newest first. Red is outside the normal range.</p>
      ${p.results.map((g) => {
        const ds = [...new Set(g.rows.flatMap((r) => Object.keys(r[4])))].sort().reverse();
        return `<div class="panel"><h3>${esc(g.group)}</h3><div class="scroll"><table>
          <thead><tr><th>Test</th>${ds.map((d) => `<th>${date(d, "short")}</th>`).join("")}<th>Normal</th></tr></thead>
          <tbody>${g.rows.map((r) => {
            const [name, meaning, unit, range, vals, lo, hi, forced] = r, dp = dpOf(range);
            return `<tr><td>${esc(name)}${meaning ? `<small>${esc(meaning)}</small>` : ""}</td>${ds.map((d) => {
              const v = vals[d];
              if (v == null) return "<td class=rg>—</td>";
              const out = forced ? true : isOut(v, lo, hi);
              return `<td class="${out ? "out" : ""}">${esc(fmt(v, dp))}</td>`;
            }).join("")}<td class="rg">${range === "—" ? "" : esc(range) + (unit ? " " + esc(unit) : "")}</td></tr>`;
          }).join("")}</tbody></table></div>${g.note ? `<p class="note">${esc(g.note)}</p>` : ""}</div>`;
      }).join("")}</section>`;
  }

  function visits(p) {
    return `<section id="visits"><h2>Visits</h2><p class="lede">Clinic visits and earlier lab work.</p>
      ${p.visits.map((v) => `<div class="visit"><h3>${date(v.date)}<span>${esc(v.doctor)}</span></h3>
        <div><p><b>Findings.</b> ${esc(v.found)}</p><p><b>Plan.</b> ${esc(v.plan)}</p><p class="lede" style="margin:0">${esc(v.place)}</p></div></div>`).join("")}</section>`;
  }

  // ---------- viewer ----------
  const viewer = $("#viewer");
  function openDoc(p, i) {
    const d = p.documents[i];
    $(".v-title", viewer).textContent = `${p.short}: ${d.title}`;
    $(".v-sub", viewer).textContent = `${date(d.date)}, ${d.by}`;
    const pdf = $(".v-pdf", viewer);
    pdf.hidden = !d.pdf;
    if (d.pdf) pdf.href = d.pdf;
    $(".v-body", viewer).innerHTML = d.pages.map((src, n) => `${d.pages.length > 1 ? `<div class="pg">Page ${n + 1} of ${d.pages.length}</div>` : ""}<img src="${esc(src)}" alt="${esc(d.title)}, page ${n + 1}">`).join("");
    viewer.hidden = false;
    document.body.style.overflow = "hidden";
    $(".v-close", viewer).focus();
  }
  function closeDoc() { viewer.hidden = true; document.body.style.overflow = ""; }

  // ---------- doctor view ----------
  const dmy = (d) => { const [y, m, dd] = d.split("-"); return dd + "/" + m + "/" + y.slice(2); };
  function freq(m) {
    const w = m.when;
    if (!w.length) return "PRN";
    if (w.length === 2 && w.includes("Morning") && w.includes("Night")) return "BD";
    return "OD, " + { Morning: "morning", Afternoon: "midday", Night: "night" }[w[0]];
  }
  function flowsheet(p) {
    const ds = [...new Set(p.results.flatMap((g) => g.rows.flatMap((r) => Object.keys(r[4]))))].sort().reverse();
    return `<div class="scroll"><table class="flow"><thead><tr><th>Investigation</th>${ds.map((d) => `<th>${dmy(d)}</th>`).join("")}<th>Reference</th><th>Unit</th></tr></thead><tbody>
      ${p.results.map((g) => `<tr class="gh"><td colspan="${ds.length + 3}">${esc(g.group)}</td></tr>` + g.rows.map((r) => {
        const [name, , unit, range, vals, lo, hi, forced] = r, dp = dpOf(range);
        return `<tr><td>${esc(name)}</td>${ds.map((d) => {
          const v = vals[d];
          if (v == null) return "<td class=rg></td>";
          let f = "";
          if (forced) f = forced; else if (typeof v === "number") f = hi != null && v > hi ? "H" : lo != null && v < lo ? "L" : "";
          return `<td class="${f ? "out" : ""}">${esc(fmt(v, dp))}${f ? " " + f : ""}</td>`;
        }).join("")}<td class="rg">${range === "—" ? "" : esc(range)}</td><td class="rg">${esc(unit)}</td></tr>`;
      }).join("")).join("")}</tbody></table></div>`;
  }
  function doctor(p) {
    const c = p.clinical, first = p.visits[p.visits.length - 1].date;
    return `<div class="wrap clin">
      <div class="clin-head"><div><p class="kicker">Clinical summary</p><h1>${esc(p.name)}</h1>
        <p class="who-line">${p.age} y, ${c.sex === "M" ? "male" : "female"}${p.aka ? ". IDC name: " + esc(p.aka.replace(" (at IDC)", "")) : ""}. ${esc(p.ids)}. Allergies: ${esc(c.allergies)}.</p></div>
        <button class="btn" type="button" data-print>Print / save PDF</button></div>
      <div class="caveat"><b>Compiled by family members, not by a clinician.</b> Lab values were copied from the IDC reports. Diagnoses, medicines and doses were transcribed from a handwritten prescription and may contain errors; names marked <em>unclear</em> could not be read with confidence. H and L flags are derived from the reference range printed on each report. The original documents below are authoritative. Covers ${dmy(first)} to ${dmy(H.updated)}.</div>
      <section class="origs"><h2>Original documents</h2><div class="docs">${p.documents.map((d, i) => `<button class="doc" type="button" data-doc="${i}"><div class="paper" style="background-image:url('${esc(d.pages[0])}')"></div><b>${esc(d.title)}, ${dmy(d.date)}</b><span>${esc(d.by)}. ${esc(d.detail)}. ${d.pages.length} page${d.pages.length > 1 ? "s" : ""}.</span>${d.pdf ? `<span><a href="${esc(d.pdf)}" target="_blank" rel="noopener" data-stop>PDF</a></span>` : ""}</button>`).join("")}</div></section>

      <div class="c2">
        <section><h2>Problem list</h2><ol class="probs">${c.problems.map((x) => `<li><b>${esc(x.term)}</b><span>${esc(x.detail)}</span></li>`).join("")}</ol>
          ${c.findings.length ? `<h3>Investigation findings</h3><ul class="plain">${c.findings.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>` : ""}</section>
        <section><h2>Current medication</h2><div class="scroll"><table class="meds"><thead><tr><th>Drug</th><th>Dose / frequency</th><th>Indication</th></tr></thead><tbody>
          ${p.medicines.map((m) => `<tr><td><b>${esc(m.name)}</b>${m.sure ? "" : ' <em class="unc">unclear</em>'}<small>${esc(m.what || "Contents not confirmed")}</small></td><td>${freq(m)}<small>${esc(m.note)}</small></td><td>${esc(m.for)}</td></tr>`).join("")}
          </tbody></table></div><p class="src">As prescribed ${dmy(p.visits[0].date)} by ${esc(p.visits[0].doctor)}; frequencies transcribed from handwritten instructions. Whether these are new or continued medicines, and adherence, are not documented.</p>
          <h3>Vital signs</h3><div class="scroll"><table class="vit"><thead><tr><th>Date</th><th>BP (mmHg)</th><th>HR</th><th>Weight</th><th>Setting</th></tr></thead><tbody>
          ${c.vitals.map((v) => `<tr><td>${dmy(v.date)}</td><td>${esc(v.bp || "—")}</td><td>${esc(v.hr || "—")}</td><td>${esc(v.wt || "—")}</td><td>${esc(v.note)}</td></tr>`).join("")}</tbody></table></div></section>
      </div>

      <section><h2>Investigations</h2>${flowsheet(p)}<p class="src">H/L derived from the printed reference range. Blank cell: test not done on that date.</p>
        ${p.pending?.length ? `<p class="pendline"><b>Pending:</b> ${p.pending.map((x) => `${esc(x.test)} (${esc(x.where)}, due ${esc(x.due)})`).join("; ")}.</p>` : ""}
        ${c.reports.length ? `<h3>Reports</h3>${c.reports.map((r) => `<p class="rep"><b>${esc(r.name)}, ${dmy(r.date)}.</b> ${esc(r.text)} <span>${esc(r.by)}</span></p>`).join("")}` : ""}
        ${p.results.filter((g) => g.note).map((g) => `<p class="rep"><b>${esc(g.group)}:</b> ${esc(g.note)}</p>`).join("")}</section>

      <section><h2>Encounters</h2><div class="scroll"><table class="enc"><thead><tr><th>Date</th><th>Clinician / setting</th><th>Findings</th><th>Plan</th></tr></thead><tbody>
        ${p.visits.map((v) => `<tr><td>${dmy(v.date)}</td><td>${esc(v.doctor)}<small>${esc(v.place)}</small></td><td>${esc(v.found)}</td><td>${esc(v.plan)}</td></tr>`).join("")}</tbody></table></div></section>

    </div>`;
  }

  // ---------- page ----------
  function render() {
    const p = H.people.find((x) => x.id === pid);
    $("#who").innerHTML = H.people.map((x) => `<button type="button" data-p="${x.id}" aria-current="${x.id === pid}">${esc(x.short)}</button>`).join("");
    $("#mode").innerHTML = [["family", "Family"], ["doctor", "Doctor"]].map(([m, l]) => `<button type="button" data-m="${m}" aria-pressed="${m === mode}">${l}</button>`).join("");
    document.body.dataset.mode = mode;
    $("#app").innerHTML = mode === "doctor" ? doctor(p) : `<div class="wrap"><div class="head"><h1>${esc(p.name)}</h1>
      <p class="who-line">${esc(p.intro)}</p><p class="dx">${esc(p.conditions.join(", "))}.</p>
      <nav class="sectnav" aria-label="Sections"><a href="#overview">Overview</a><a href="#medicines">Medicines</a><a href="#reports">Reports</a><a href="#results">All results</a><a href="#visits">Visits</a></nav></div>
      ${overview(p)}${medicines(p)}${reports(p)}${results(p)}${visits(p)}</div>`;
    document.title = `${p.short}: ${mode === "doctor" ? "Clinical summary" : "Family Health Record"}`;
  }

  document.addEventListener("click", (e) => {
    const b = e.target.closest("[data-p]");
    if (b) { pid = b.dataset.p; setHash(); render(); window.scrollTo(0, 0); return; }
    const m = e.target.closest("[data-m]");
    if (m) { mode = m.dataset.m; setHash(); render(); window.scrollTo(0, 0); return; }
    if (e.target.closest("[data-print]")) return window.print();
    if (e.target.closest("[data-stop]")) return;
    const d = e.target.closest("[data-doc]");
    if (d) return openDoc(H.people.find((x) => x.id === pid), +d.dataset.doc);
    if (e.target.closest(".v-close")) return closeDoc();
    const a = e.target.closest(".sectnav a");
    if (a) { e.preventDefault(); document.getElementById(a.getAttribute("href").slice(1)).scrollIntoView(); }
  });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !viewer.hidden) closeDoc(); });
  window.addEventListener("hashchange", () => { readHash(); render(); });
  render();
}

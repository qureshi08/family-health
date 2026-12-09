(function () {
  const H = window.HEALTH;
  const $ = (s, el = document) => el.querySelector(s);
  const esc = (s) => String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const date = (d, short) => new Date(d + "T00:00:00").toLocaleDateString("en-GB", short ? { day: "numeric", month: "short" } : { day: "numeric", month: "short", year: "numeric" });
  const fmt = (v, dp = 0) => (typeof v === "number" ? (Math.abs(v) >= 1000 ? v.toLocaleString("en-US") : v.toFixed(Math.max(dp, (String(v).split(".")[1] || "").length))) : v);
  const LABEL = { bad: "Needs attention", warn: "Keep an eye", good: "Fine", wait: "Awaiting" };

  let pid = (location.hash.slice(1) || H.people[0].id);
  if (!H.people.some((p) => p.id === pid)) pid = H.people[0].id;

  function status(row) {
    const [, , , , vals, lo, hi, forced] = row;
    const dates = Object.keys(vals).sort();
    const v = vals[dates[dates.length - 1]];
    if (forced) return forced === "H" || forced === "L" ? "bad" : forced;
    if (typeof v !== "number") return "";
    if (hi != null && v > hi) return "bad";
    if (lo != null && v < lo) return "bad";
    return "";
  }

  // ---------- sections ----------
  function hero(p) {
    return `<div class="hero"><h1>${esc(p.name)}</h1>
      <div class="meta">${esc(p.short)} · ${p.age} years · ${esc(p.sex)}${p.aka ? " · " + esc(p.aka) : ""} · ${esc(p.ids)}</div>
      <div class="chips">${p.conditions.map((c) => `<span class="chip">${esc(c)}</span>`).join("")}</div></div>
      <nav class="secnav"><a href="#s-sum">Summary</a><a href="#s-docs">Original reports</a><a href="#s-meds">Medicines</a><a href="#s-res">Test results</a><a href="#s-vis">Doctor visits</a></nav>`;
  }

  function summary(p) {
    return `<section id="s-sum"><div class="sh"><h2>Summary</h2><span class="hint">Updated ${date(H.updated)}</span></div>
      <div class="sum">${p.summary.map((s) => `<div class="card s ${s.status}">
        <div class="top"><span class="area">${esc(s.area)}</span><span class="badge">${LABEL[s.status]}</span></div>
        <div class="val">${esc(s.value)}</div><p>${esc(s.text)}</p></div>`).join("")}</div></section>`;
  }

  function docs(p) {
    return `<section id="s-docs"><div class="sh"><h2>Original reports & prescriptions</h2><span class="hint">Tap to open</span></div>
      <div class="docs">${p.documents.map((d, i) => `<div class="card doc" data-doc="${i}" role="button" tabindex="0">
        <div class="thumb" style="background-image:url('${esc(d.pages[0])}')"><span class="badge ${d.kind === "Lab report" ? "wait" : "good"} kind">${esc(d.kind)}</span><span class="pages">${d.pages.length} page${d.pages.length > 1 ? "s" : ""}</span></div>
        <div class="body"><div class="t">${esc(d.title)} — ${date(d.date)}</div><div class="d">${esc(d.by)}</div><div class="d">${esc(d.detail)}</div>
        <div class="acts"><span class="btn">View</span>${d.pdf ? `<a class="btn light" href="${esc(d.pdf)}" target="_blank" rel="noopener" data-stop>PDF</a>` : ""}</div></div></div>`).join("")}</div></section>`;
  }

  function meds(p) {
    const slot = (name, icon) => {
      const list = p.medicines.filter((m) => m.when.includes(name));
      if (!list.length) return "";
      return `<div class="card slot"><h3><i>${icon}</i>${name}</h3><ul>${list.length ? list.map((m) => `<li>${esc(m.name)}${m.check ? '<span class="chk">check</span>' : ""}<small>${esc(m.note)}</small></li>`).join("") : '<li><small>Nothing</small></li>'}</ul></div>`;
    };
    const prn = p.medicines.filter((m) => !m.when.length);
    return `<section id="s-meds"><div class="sh"><h2>Medicines — daily schedule</h2><span class="hint">From prescription of ${date(p.visits[0].date)}</span></div>
      <div class="sched">${["Morning","Afternoon","Night"].map((n,i)=>slot(n,["🌅","☀️","🌙"][i])).join("")}</div>
      ${prn.length ? `<div class="card slot" style="margin-bottom:14px"><h3><i>💊</i>Only when needed</h3><ul>${prn.map((m) => `<li>${esc(m.name)}${m.check ? '<span class="chk">check</span>' : ""}<small>${esc(m.note)}</small></li>`).join("")}</ul></div>` : ""}
      <div class="card"><table><thead><tr><th>Medicine</th><th>For</th><th class="hide-m">Contains</th><th>How</th></tr></thead><tbody>
      ${p.medicines.map((m) => `<tr><td><b>${esc(m.name)}</b>${m.check ? '<span class="chk">check</span>' : ""}</td><td>${esc(m.for)}</td><td class="hide-m">${esc(m.what)}</td><td>${esc(m.note)}${m.when.length ? `<small>${m.when.join(" & ")}</small>` : ""}</td></tr>`).join("")}
      </tbody></table></div></section>`;
  }

  function resultRow(r) {
    const [name, meaning, unit, range, vals, lo] = r;
    const dates = Object.keys(vals).sort();
    const last = dates[dates.length - 1];
    const st = status(r);
    const v = vals[last];
    const dir = st ? (typeof v === "number" && lo != null && v < lo ? "Low" : "High") : "";
    const prev = dates.slice(0, -1).reverse();
    const dp = Math.max(0, ...(String(range).match(/\d+\.\d+/g) || []).map((x) => x.split(".")[1].length));
    return `<tr><td><b>${esc(name)}</b>${meaning ? `<small>${esc(meaning)}</small>` : ""}</td>
      <td><span class="res ${st}">${esc(fmt(v, dp))}</span> <span class="unit">${esc(unit)}</span>${dir ? ` <span class="badge bad">${dir}</span>` : ""}
      ${prev.length ? `<div class="prev">Before: ${prev.map((d) => `<span>${esc(fmt(vals[d], dp))} (${date(d, true)})</span>`).join(" · ")}</div>` : ""}</td>
      <td class="rng">${esc(range)}</td></tr>`;
  }

  function results(p) {
    const allDates = new Set(); p.results.forEach((g) => g.rows.forEach((r) => Object.keys(r[4]).forEach((d) => allDates.add(d))));
    const latest = [...allDates].sort().pop();
    const head = `<thead><tr><th>Test</th><th>Result${latest ? ` (${date(latest, true)})` : ""}</th><th>Normal range</th></tr></thead>`;
    const pend = p.pending?.length ? `<div class="card pend" style="margin-bottom:14px"><h3>⏳ Awaiting results</h3><ul>${p.pending.map((x) => `<li><b>${esc(x.test)}</b> — due ${esc(x.due)} (${esc(x.where)})</li>`).join("")}</ul></div>` : "";
    return `<section id="s-res"><div class="sh"><h2>Test results</h2><span class="hint">Red = outside normal range</span></div>${pend}
      ${p.results.map((g) => {
        const flagged = g.rows.filter((r) => status(r));
        const many = g.rows.length > 6;
        const first = many ? g.rows.filter((r, i) => i < 3 || status(r)) : g.rows;
        const rest = many ? g.rows.filter((r) => !first.includes(r)) : [];
        return `<div class="card grp"><h3>${esc(g.group)} ${flagged.length ? `<span class="badge bad">${flagged.length} abnormal</span>` : '<span class="badge good">All normal</span>'}</h3>
          <table class="rt">${head}<tbody>${first.map(resultRow).join("")}</tbody></table>
          ${rest.length ? `<details><summary>Show ${rest.length} more values</summary><table class="rt"><tbody>${rest.map(resultRow).join("")}</tbody></table></details>` : ""}
          ${g.note ? `<div class="note">${esc(g.note)}</div>` : ""}</div>`;
      }).join("")}</section>`;
  }

  function visits(p) {
    return `<section id="s-vis"><div class="sh"><h2>Doctor visits & lab history</h2></div>
      ${p.visits.map((v) => `<div class="card visit"><div class="date">${date(v.date)}<small>${esc(v.doctor)}</small></div>
        <div><p class="d" style="color:var(--muted)">${esc(v.place)}</p><p><b>Found:</b> ${esc(v.found)}</p><p><b>Plan:</b> ${esc(v.plan)}</p></div></div>`).join("")}</section>`;
  }

  // ---------- viewer ----------
  function openDoc(p, i) {
    const d = p.documents[i], v = $("#viewer");
    $(".v-title", v).textContent = `${p.short} — ${d.title}`;
    $(".v-sub", v).textContent = `${date(d.date)} · ${d.by} · ${d.pages.length} page${d.pages.length > 1 ? "s" : ""}`;
    const pdf = $(".v-pdf", v); pdf.hidden = !d.pdf; if (d.pdf) pdf.href = d.pdf;
    $(".v-body", v).innerHTML = d.pages.map((src, n) => `${d.pages.length > 1 ? `<div class="pg">Page ${n + 1} of ${d.pages.length}</div>` : ""}<img src="${esc(src)}" alt="${esc(d.title)} page ${n + 1}">`).join("");
    $(".v-body", v).scrollTop = 0;
    v.hidden = false; document.body.style.overflow = "hidden";
  }
  function closeDoc() { $("#viewer").hidden = true; document.body.style.overflow = ""; }

  // ---------- render ----------
  function render() {
    const p = H.people.find((x) => x.id === pid);
    $("#who").innerHTML = H.people.map((x) => `<button data-p="${x.id}" class="${x.id === pid ? "on" : ""}"><b>${esc(x.short)}</b><span>${esc(x.name)}, ${x.age}</span></button>`).join("");
    $("#app").innerHTML = hero(p) + summary(p) + docs(p) + meds(p) + results(p) + visits(p);
    document.title = `${p.short} — Family Health`;
    document.documentElement.style.setProperty("--barh", $(".bar").offsetHeight + "px");
  }

  document.addEventListener("click", (e) => {
    const b = e.target.closest("[data-p]");
    if (b) { pid = b.dataset.p; history.replaceState(null, "", "#" + pid); render(); window.scrollTo(0, 0); return; }
    if (e.target.closest("[data-stop]")) return;
    const d = e.target.closest("[data-doc]");
    if (d) return openDoc(H.people.find((x) => x.id === pid), +d.dataset.doc);
    if (e.target.closest(".v-close")) return closeDoc();
    const a = e.target.closest(".secnav a");
    if (a) { e.preventDefault(); document.querySelector(a.getAttribute("href")).scrollIntoView(); }
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeDoc();
    if (e.key === "Enter" && e.target.matches("[data-doc]")) e.target.click();
  });
  render();
})();

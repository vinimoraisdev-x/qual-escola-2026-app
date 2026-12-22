(function () {
  const Engine = window.QualEscolaEngine;
  const PIE_COLORS = ["#1f7a4d", "#5aa86a", "#e0b000", "#e07a2f", "#c0392b", "#2e75b6", "#7f8c9b", "#8e6bb0"];
  const state = { data: null, scope: "GERAL", includeComments: false, pdfMode: null };
  const DESKTOP_PAGE = { width: 1122, height: 794 };
  const MOBILE_PAGE = { width: 794, height: 1123 };

  const statusEl = document.getElementById("status");
  const navEl = document.getElementById("nav");
  const reportEl = document.getElementById("report");
  const emptyEl = document.getElementById("empty");
  const commentsToggle = document.getElementById("includeComments");

  function esc(value) {
    return String(value || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
  }

  function header() {
    return `
      <div class="page-head">
        <img class="logo-sas" src="assets/logo-sas.png" alt="Secretaria de Assistência Social e Governo de Pernambuco" />
        <img class="logo-esf" src="assets/logo-esfosuas-horizontal.png" alt="ESFOSUAS/PE" />
      </div>`;
  }

  function footer(page, total) {
    return `<div class="footer">${page} de ${total}</div>`;
  }

  function kpiBox(label, value) {
    return `<div class="kpi"><b>${esc(value)}</b><span>${esc(label)}</span></div>`;
  }

  function bars(items, base) {
    const max = Math.max(...items.map((item) => item.value), 1);
    return `<div class="bars">${items
      .map((item) => {
        const width = Math.round((item.value / max) * 100);
        return `<div class="bar-row">
          <div class="name">${esc(item.label)}</div>
          <div class="track"><i style="width:${width}%"></i></div>
          <div class="val">${item.value} de ${base} (${item.pct}%)</div>
        </div>`;
      })
      .join("")}</div>`;
  }

  function coverageBars(items) {
    return `<div class="bars">${items
      .map((item) => {
        const width = item.munis ? Math.round((item.responded / item.munis) * 100) : 0;
        return `<div class="bar-row">
          <div class="name">${esc(item.label)}</div>
          <div class="track"><i style="width:${width}%"></i></div>
          <div class="val">${item.responded} de ${item.munis} (${item.pct}%)</div>
        </div>`;
      })
      .join("")}</div>`;
  }

  function pie(items) {
    const total = items.reduce((sum, item) => sum + item.value, 0) || 1;
    let acc = 0;
    const stops = items.map((item, index) => {
      const start = (acc / total) * 100;
      acc += item.value;
      const end = (acc / total) * 100;
      return `${PIE_COLORS[index % PIE_COLORS.length]} ${start}% ${end}%`;
    });
    const legend = items
      .map(
        (item, index) =>
          `<div><i style="background:${PIE_COLORS[index % PIE_COLORS.length]}"></i><span>${esc(item.label)}</span><b>${item.value} (${item.pct}%)</b></div>`
      )
      .join("");
    return `<div class="pie-wrap"><div class="pie" style="background:conic-gradient(${stops.join(",")})" aria-hidden="true"></div><div class="pie-legend" aria-label="Legenda">${legend}</div></div>`;
  }

  function usePie(chart) {
    return chart.items.length <= 5 && !chart.rank && chart.items.every((item) => item.label.length <= 48);
  }

  function chartSpan(chart) {
    const longLabels = chart.items.some((item) => item.label.length > 48);
    if (longLabels || chart.items.length >= 6) return 2;
    return 1;
  }

  function chartCard(chart, compact) {
    const body = usePie(chart) ? pie(chart.items) : bars(chart.items, chart.base);
    const wide = !compact && chartSpan(chart) === 2;
    return `<article class="card${wide ? " wide" : ""}" data-wide="${wide ? "1" : "0"}"><h3>${esc(chart.title)}</h3>${body}<div class="note">Base: ${chart.base} respostas.</div></article>`;
  }

  function coverPage(kpi) {
    return `<section class="page cover">
      <img class="topo" src="assets/logo-sas.png" alt="Secretaria de Assistência Social e Governo de Pernambuco" />
      <img class="marca" src="assets/logo-esfosuas-horizontal.png" alt="ESFOSUAS/PE" />
      <div>
        <h1>Qual a Escola do SUAS de Pernambuco<br />(ESFOSUAS/PE) que eu quero?</h1>
        <div class="sub">${esc(kpi.title)} · ${esc(kpi.subtitle)}</div>
      </div>
      <div class="meta">Respostas sistematizadas a partir da planilha da pesquisa · GETEP/SEASS · 2026</div>
    </section>`;
  }

  function municipioTable(rows) {
    return `<table class="table"><thead><tr><th>Município</th><th>Situação</th><th>Respostas</th></tr></thead><tbody>
      ${rows
        .map((row) => `<tr><td>${esc(row.MUNICÍPIO)}</td><td>${esc(row.RESPONDIDO)}</td><td>${esc(row["QNT RESPOSTAS"] || 0)}</td></tr>`)
        .join("")}
    </tbody></table>`;
  }

  function municipioBoard(munis) {
    if (munis.length > 12) {
      const mid = Math.ceil(munis.length / 2);
      return `<div class="muni-grid">${municipioTable(munis.slice(0, mid))}${municipioTable(munis.slice(mid))}</div>`;
    }
    return municipioTable(munis);
  }

  function panoramaPage(data, scope, kpi) {
    const rows = Engine.scopeRows(data, scope);
    if (scope === "ESTADO") {
      const geral = Engine.kpis(data, "GERAL");
      const charts = Engine.buildCharts(rows).slice(0, 2);
      return `<section class="page panorama-page sas-page chart-page charts-2">
        ${header()}
        <h2>${esc(kpi.title)}</h2>
        <p class="lead">${esc(kpi.subtitle)}</p>
        <div class="kpis">
          ${kpiBox("Respostas da equipe SAS", kpi.respostas)}
          ${kpiBox("Respostas no relatório geral", geral.respostas)}
          ${kpiBox("Participação no total", Math.round((kpi.respostas / geral.respostas) * 100) + "%")}
        </div>
        <div class="card leitura-card">
          <h3>Leitura do recorte</h3>
          <p>Este relatório reúne somente as ${rows.length} respostas da equipe da Secretaria de Assistência Social. Elas também entram no relatório geral, que soma ${geral.respostas} respostas.</p>
        </div>
        <div class="chart-grid">${charts.map((chart) => chartCard(chart, true)).join("")}</div>
      </section>`;
    }

    const kpis = [
      kpiBox("Municípios", kpi.munisTotal),
      kpiBox("Municípios que responderam", kpi.munisResp),
      kpiBox("Adesão", kpi.pct + "%"),
      kpiBox("Respostas", kpi.respostas),
    ].join("") + (scope === "GERAL" ? kpiBox("Respostas da equipe SAS", kpi.estado) : "");

    if (scope !== "GERAL") {
      const munis = data.monitoramento.filter((row) => row.RD === scope);
      return `<section class="page panorama-page recorte-page">
        ${header()}
        <h2>${esc(kpi.title)}</h2>
        <p class="lead">${esc(kpi.subtitle)}</p>
        <div class="kpis">${kpis}</div>
        <div class="card leitura-card">
          <h3>Leitura do recorte</h3>
          <p>${esc(kpi.subtitle)}: ${kpi.munisResp} de ${kpi.munisTotal} municípios responderam, com ${kpi.respostas} respostas.</p>
        </div>
        <div class="card muni-card">
          <h3>Municípios da região</h3>
          ${municipioBoard(munis)}
        </div>
      </section>`;
    }

    const pan = Engine.panorama(data);
    return `<section class="page panorama-page">
      ${header()}
      <h2>${esc(kpi.title)}</h2>
      <p class="lead">${esc(kpi.subtitle)}</p>
      <div class="kpis">${kpis}</div>
      <div class="card"><h3>Municípios que responderam, por Região de Desenvolvimento (RD)</h3>
        ${coverageBars(pan)}
        <div class="legend"><span><i style="background:#2e75b6"></i>Responderam</span><span><i style="background:#d9d9d9"></i>Total de municípios da RD</span></div>
      </div>
    </section>`;
  }

  function recortePage(data, kpi) {
    const pan = Engine.panorama(data);
    return `<section class="page">
      ${header()}
      <h2>${esc(kpi.title)}</h2>
      <p class="lead">Respostas por recorte</p>
      <div class="card">
        <table class="table"><thead><tr><th>Recorte</th><th>Municípios</th><th>Responderam</th><th>Adesão</th><th>Respostas</th></tr></thead><tbody>
        ${pan
          .map(
            (item) =>
              `<tr><td>${esc(item.label)}</td><td>${item.munis}</td><td>${item.responded}</td><td>${item.pct}%</td><td>${item.respostas}</td></tr>`
          )
          .join("")}
        <tr><td>Equipe SAS</td><td>—</td><td>—</td><td>—</td><td>${kpi.estado}</td></tr>
        </tbody></table>
      </div>
    </section>`;
  }

  function municipioPages(data, scope, kpi) {
    if (scope === "GERAL") return [recortePage(data, Engine.kpis(data, "GERAL"))];
    return [];
  }

  function pageBox() {
    return state.pdfMode === "mobile" ? MOBILE_PAGE : DESKTOP_PAGE;
  }

  function chartPages(charts, kpi) {
    if (state.pdfMode === "mobile") {
      return charts.map((chart) => `<section class="page chart-page charts-1">
        ${header()}
        <h2>${esc(kpi.title)}</h2>
        <p class="lead">${esc(chart.block)}</p>
        <div class="chart-grid">${chartCard(chart)}</div>
      </section>`);
    }
    const pages = [];
    let current = [];
    let slots = 0;
    const flush = () => {
      if (!current.length) return;
      const blocks = [...new Set(current.map((chart) => chart.block))];
      pages.push(`<section class="page chart-page">
        ${header()}
        <h2>${esc(kpi.title)}</h2>
        <p class="lead">${esc(blocks.join(" · "))}</p>
        <div class="chart-grid">${current.map(chartCard).join("")}</div>
      </section>`);
      current = [];
      slots = 0;
    };
    const rowCount = (list) => {
      let rows = 0;
      let col = 0;
      list.forEach((chart) => {
        if (chartSpan(chart) === 2) {
          if (col) rows += 1;
          rows += 1;
          col = 0;
        } else {
          col += 1;
          if (col === 2) {
            rows += 1;
            col = 0;
          }
        }
      });
      return rows + (col ? 1 : 0);
    };
    charts.forEach((chart) => {
      const span = chartSpan(chart);
      if (current.length && (current.length >= 4 || slots + span > 4 || rowCount(current.concat(chart)) > 2)) flush();
      current.push(chart);
      slots += span;
    });
    flush();
    return pages;
  }

  function fitChartPages() {
    reportEl.querySelectorAll(".chart-page").forEach((page) => {
      const cards = [...page.querySelectorAll(".chart-grid .card")];
      cards.forEach((card) => {
        card.classList.remove("fill");
        card.classList.toggle("wide", card.dataset.wide === "1");
      });
      let col = 0;
      cards.forEach((card, index) => {
        if (card.classList.contains("wide")) {
          if (col === 1) cards[index - 1].classList.add("wide", "fill");
          col = 0;
          return;
        }
        col = col === 0 ? 1 : 0;
        if (index === cards.length - 1 && col === 1) card.classList.add("wide", "fill");
      });
      const count = cards.length;
      page.classList.toggle("charts-1", count === 1);
      page.classList.toggle("charts-2", count === 2);
      page.classList.toggle("charts-3", count === 3);
      page.classList.toggle("charts-4", count >= 4);
    });
  }

  function reflowChartPages() {
    let guard = 0;
    while (guard < 80) {
      guard += 1;
      const limit = pageBox().height;
      const overflowing = [...reportEl.querySelectorAll(".chart-page")].find(
        (page) => page.scrollHeight > limit + 1 && page.querySelectorAll(".chart-grid .card").length > 1
      );
      if (!overflowing) break;
      const cards = [...overflowing.querySelectorAll(".chart-grid .card")];
      const moved = cards[cards.length - 1];
      const next = overflowing.nextElementSibling;
      if (next && next.classList.contains("chart-page")) {
        next.querySelector(".chart-grid").prepend(moved);
        fitChartPages();
      } else {
        const clone = overflowing.cloneNode(true);
        clone.querySelector(".chart-grid").innerHTML = "";
        const lead = clone.querySelector(".lead");
        if (lead && !lead.textContent.includes("continuação")) lead.textContent += " (continuação)";
        overflowing.after(clone);
        clone.querySelector(".chart-grid").appendChild(moved);
        fitChartPages();
      }
    }
  }

  function commentPages(rows, kpi) {
    const data = Engine.comments(rows);
    const pages = [];
    const render = (list, title) => {
      if (!list.length) return;
      pages.push(`<section class="page">
        ${header()}
        <h2>${esc(kpi.title)}</h2>
        <p class="lead">${esc(title)} · ${list.length} comentários</p>
        <div class="quotes">${list
          .map((item) => `<article class="quote"><b>${esc(item.municipio)}</b>${esc(item.texto)}</article>`)
          .join("")}</div>
      </section>`);
    };
    render(data.principios, "Outras diretrizes e princípios indicados");
    render(data.escola, "Qual a escola do SUAS que eu quero?");
    return pages;
  }

  function packCommentPages() {
    const sections = [...reportEl.querySelectorAll(".page")].filter((page) => page.querySelector(".quotes"));
    sections.forEach((page) => {
      const quotes = [...page.querySelectorAll(".quote")];
      const box = page.querySelector(".quotes");
      box.innerHTML = "";
      let current = page;
      quotes.forEach((quote) => {
        current.querySelector(".quotes").appendChild(quote);
        if (current.scrollHeight > pageBox().height && current.querySelectorAll(".quote").length > 1) {
          current.querySelector(".quotes").removeChild(quote);
          const next = current.cloneNode(true);
          next.querySelector(".quotes").innerHTML = "";
          const lead = next.querySelector(".lead");
          if (lead && !lead.textContent.includes("continuação")) {
            lead.textContent = lead.textContent.replace(" · ", " (continuação) · ");
          }
          current.after(next);
          current = next;
          current.querySelector(".quotes").appendChild(quote);
        }
      });
    });
  }

  function renderNav() {
    const items = [
      { id: "GERAL", label: "Relatório geral" },
      { id: "ESTADO", label: "Equipe SAS" },
      ...Engine.RD_ORDER.map((rd) => ({ id: rd, label: Engine.RD_LABEL[rd] })),
    ];
    navEl.innerHTML = items
      .map((item) => `<button type="button" data-scope="${esc(item.id)}" class="${item.id === state.scope ? "active" : ""}"${item.id === state.scope ? ' aria-current="page"' : ""}>${esc(item.label)}</button>`)
      .join("");
  }

  function renderReport() {
    if (!state.data) return;
    const kpi = Engine.kpis(state.data, state.scope);
    const rows = Engine.scopeRows(state.data, state.scope);
    const charts = Engine.buildCharts(rows);
    const chartList = state.scope === "ESTADO" ? charts.slice(2) : charts;
    const pages = [
      coverPage(kpi),
      panoramaPage(state.data, state.scope, kpi),
      ...municipioPages(state.data, state.scope, kpi),
      ...chartPages(chartList, kpi),
      ...(state.includeComments ? commentPages(rows, kpi) : []),
    ];
    applyLayoutClass();
    const measuring = state.pdfMode === "mobile" ? "print-layout-mobile" : "print-layout";
    document.body.classList.add(measuring);
    reportEl.innerHTML = pages.join("");
    fitChartPages();
    reflowChartPages();
    fitChartPages();
    if (state.includeComments) packCommentPages();
    splitTallPages();
    const rendered = [...reportEl.querySelectorAll(".page")];
    rendered.forEach((page, index) => {
      const old = page.querySelector(".footer");
      if (old) old.remove();
      page.insertAdjacentHTML("beforeend", footer(index + 1, rendered.length));
    });
    reportEl.hidden = false;
    emptyEl.hidden = true;
    renderNav();
    if (!state.pdfMode) document.body.classList.remove("print-layout", "print-layout-mobile");
    fitViewport();
    document.title = kpi.title + " — Qual a Escola do SUAS que eu quero?";
  }

  function splitTallPages() {
    if (state.pdfMode !== "mobile") return;
    const limit = MOBILE_PAGE.height;
    let guard = 0;
    while (guard < 40) {
      guard += 1;
      const page = [...reportEl.querySelectorAll(".page")].find(
        (item) => item.scrollHeight > limit + 1 && (item.querySelector(".bars") || item.querySelector(".quotes") || item.querySelector(".table"))
      );
      if (!page) break;
      const bars = page.querySelector(".bars");
      const barRows = bars ? [...bars.children] : [];
      if (barRows.length > 4) {
        const next = page.cloneNode(true);
        const nextBars = next.querySelector(".bars");
        nextBars.innerHTML = "";
        barRows.slice(Math.ceil(barRows.length / 2)).forEach((row) => nextBars.appendChild(row));
        const lead = next.querySelector(".lead");
        if (lead && !lead.textContent.includes("continuação")) lead.textContent += " (continuação)";
        page.after(next);
        continue;
      }
      const tableRows = [...page.querySelectorAll(".muni-card tbody tr, .card > .table tbody tr")];
      if (tableRows.length > 8) {
        const next = page.cloneNode(true);
        const sourceBodies = [...page.querySelectorAll("tbody")];
        const nextBodies = [...next.querySelectorAll("tbody")];
        sourceBodies.forEach((body, index) => {
          const rows = [...body.children];
          const keep = Math.ceil(rows.length / 2);
          nextBodies[index].innerHTML = "";
          rows.slice(keep).forEach((row) => nextBodies[index].appendChild(row));
        });
        const lead = next.querySelector(".lead");
        if (lead && !lead.textContent.includes("continuação")) lead.textContent += " (continuação)";
        page.after(next);
        continue;
      }
      break;
    }
  }

  function applyLayoutClass() {
    const phone = state.pdfMode === "mobile" || (!state.pdfMode && window.matchMedia("(max-width: 719px)").matches);
    const compact = !state.pdfMode && !phone && window.matchMedia("(max-width: 980px)").matches;
    document.body.classList.toggle("layout-phone", phone);
    document.body.classList.toggle("layout-compact", compact);
    document.body.classList.toggle("layout-desktop", state.pdfMode === "desktop" || (!state.pdfMode && !phone && !compact));
  }

  function printReport(mode) {
    if (!state.data) return;
    state.pdfMode = mode;
    document.body.classList.toggle("pdf-desktop", mode === "desktop");
    document.body.classList.toggle("pdf-mobile", mode === "mobile");
    document.getElementById("printPageSize").textContent = mode === "mobile"
      ? "@page { size: A4 portrait; margin: 0; }"
      : "@page { size: A4 landscape; margin: 0; }";
    renderReport();
    setMenu(false);
    const finish = () => {
      window.removeEventListener("afterprint", finish);
      state.pdfMode = null;
      document.body.classList.remove("pdf-desktop", "pdf-mobile", "print-layout", "print-layout-mobile");
      renderReport();
    };
    window.addEventListener("afterprint", finish);
    window.setTimeout(() => window.print(), 60);
  }

  function fitViewport() {
    applyLayoutClass();
    if (state.pdfMode) {
      document.documentElement.style.setProperty("--page-scale", "1");
      reportEl.querySelectorAll(".page").forEach((page) => {
        const shell = page.parentElement;
        if (shell && shell.classList.contains("page-shell")) {
          shell.style.width = "";
          shell.style.height = "";
        }
      });
      return;
    }
    const largeScreen = window.matchMedia("(min-width: 981px)").matches;
    const stage = document.getElementById("stage");
    const available = Math.max(280, stage.clientWidth - 16);
    const scale = largeScreen ? Math.min(1, available / 1122) : 1;
    document.documentElement.style.setProperty("--page-scale", scale.toFixed(4));
    reportEl.querySelectorAll(".page").forEach((page) => {
      let shell = page.parentElement;
      if (!shell.classList.contains("page-shell")) {
        shell = document.createElement("div");
        shell.className = "page-shell";
        page.replaceWith(shell);
        shell.appendChild(page);
      }
      if (largeScreen) {
        shell.style.width = `${Math.ceil(1122 * scale)}px`;
        shell.style.height = `${Math.ceil(page.offsetHeight * scale)}px`;
      } else {
        shell.style.width = "";
        shell.style.height = "";
      }
    });
  }

  function setMenu(open) {
    document.body.classList.toggle("menu-open", open);
    const menuBtn = document.getElementById("menuBtn");
    menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
    menuBtn.setAttribute("aria-label", open ? "Fechar lista de relatórios" : "Abrir lista de relatórios");
    document.getElementById("backdrop").hidden = !open;
  }

  function loadWorkbook(buffer, label) {
    const wb = XLSX.read(buffer, { type: "array" });
    const data = Engine.parseWorkbook(wb);
    if (!data.rows.length) throw new Error("A planilha não trouxe respostas em BASE_DADOS.");
    state.data = data;
    statusEl.textContent = `${label}: ${data.rows.length} respostas e ${data.monitoramento.length} municípios.`;
    renderReport();
  }

  async function loadDefault() {
    try {
      const res = await fetch("dados/base.xlsx");
      if (!res.ok) throw new Error("Não foi possível abrir dados/base.xlsx");
      loadWorkbook(await res.arrayBuffer(), "Base padrão");
    } catch (err) {
      statusEl.textContent = err.message;
      emptyEl.textContent = "Não foi possível abrir a base da pesquisa.";
    }
  }

  commentsToggle.addEventListener("change", () => {
    state.includeComments = commentsToggle.checked;
    renderReport();
    window.scrollTo(0, 0);
  });

  navEl.addEventListener("click", (event) => {
    const button = event.target.closest("button[data-scope]");
    if (!button) return;
    state.scope = button.getAttribute("data-scope");
    renderReport();
    setMenu(false);
    window.scrollTo(0, 0);
  });

  document.getElementById("printDesktopBtn").addEventListener("click", () => printReport("desktop"));
  document.getElementById("printMobileBtn").addEventListener("click", () => printReport("mobile"));
  document.getElementById("printBtnTop").addEventListener("click", () => setMenu(true));
  document.getElementById("menuBtn").addEventListener("click", () => {
    setMenu(!document.body.classList.contains("menu-open"));
  });
  document.getElementById("backdrop").addEventListener("click", () => setMenu(false));
  window.addEventListener("resize", () => {
    if (state.pdfMode) return;
    fitViewport();
  });

  loadDefault();
})();

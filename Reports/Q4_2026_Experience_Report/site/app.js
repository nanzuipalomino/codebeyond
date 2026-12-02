(function () {
  "use strict";

  const report = window.REPORT_DATA;
  if (!report) {
    document.body.innerHTML =
      '<main style="padding:40px;font-family:system-ui">Report data could not be loaded.</main>';
    return;
  }

  const page = document.body.dataset.page || "global";
  const mount = (selector, html) => {
    const target = document.querySelector(selector);
    if (target) target.innerHTML = html;
  };

  const escapeHtml = (value) =>
    String(value)
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;");

  const percent = (value) => `${Number(value).toFixed(1)}%`;

  function sectionHeader(kicker, title, intro) {
    return `
      <header class="section-header">
        <div>
          <div class="section-kicker">${escapeHtml(kicker)}</div>
          <h2>${escapeHtml(title)}</h2>
        </div>
        <p class="section-intro">${escapeHtml(intro)}</p>
      </header>
    `;
  }

  function bars(chart) {
    const series = chart.series[0];
    return `
      <div class="bar-chart" role="img" aria-label="${escapeHtml(chart.title)}">
        ${chart.labels
          .map(
            (label, index) => `
              <div class="bar-row">
                <span class="bar-label">${escapeHtml(label)}</span>
                <div class="bar-track" aria-hidden="true">
                  <div class="bar-fill" style="--bar-value:${Math.min(100, series.values[index])}%"></div>
                </div>
                <span class="bar-value">${percent(series.values[index])}</span>
              </div>
            `,
          )
          .join("")}
      </div>
    `;
  }

  function chartCard(chart) {
    return `
      <article class="chart-card" id="${escapeHtml(chart.id)}">
        <div class="chart-copy">
          <div class="chart-group">${escapeHtml(chart.group)}</div>
          <h3>${escapeHtml(chart.title)}</h3>
          <p class="chart-takeaway">${escapeHtml(chart.takeaway)}</p>
          <p class="chart-note"><strong>Base:</strong> ${escapeHtml(chart.base)}. ${escapeHtml(chart.note)}</p>
          ${
            chart.quote
              ? `<blockquote class="respondent-quote">${escapeHtml(chart.quote)}</blockquote>`
              : ""
          }
        </div>
        ${bars(chart)}
      </article>
    `;
  }

  function personaHeader(persona, title, intro, recorded, substantive, completed) {
    return `
      <header class="persona-overview">
        <div>
          <div class="persona-label">${escapeHtml(persona)}</div>
          <h2>${escapeHtml(title)}</h2>
          <p>${escapeHtml(intro)}</p>
        </div>
        <div class="persona-counts" aria-label="${escapeHtml(persona)} response counts">
          <div><strong>${recorded}</strong><span>recorded responses</span></div>
          <div><strong>${substantive}</strong><span>substantive responses</span></div>
          <div><strong>${completed}</strong><span>completed responses</span></div>
        </div>
      </header>
    `;
  }

  function trendTable(rows) {
    return `
      <table class="trend-table">
        <thead>
          <tr>
            <th>Developer metric</th>
            <th>Q3 2026</th>
            <th>Q4 final</th>
            <th>Change</th>
          </tr>
        </thead>
        <tbody>
          ${rows
            .map(
              (row) => `
                <tr>
                  <td>${escapeHtml(row.metric)}</td>
                  <td>${percent(row.q3)}</td>
                  <td>${percent(row.q4)}</td>
                  <td><span class="trend-change ${row.change > 0 ? "positive" : row.change < 0 ? "negative" : ""}">${row.change > 0 ? "+" : ""}${row.change.toFixed(1)} pp</span></td>
                </tr>
              `,
            )
            .join("")}
        </tbody>
      </table>
    `;
  }

  const heroConfigs = {
    overview: {
      eyebrow: "CODEBEYOND EXPERIENCE RESEARCH · Q4 2026",
      headline: "Q4 2026 Experience Research",
      summary: "Developer and Product Manager Experience",
      rows: [],
    },
    global: {
      eyebrow: report.hero.eyebrow,
      headline: report.hero.headline,
      summary: report.hero.summary,
      rows: [
        ["Responses", report.meta.recordedResponses],
        ["Response rate", `${report.meta.responseRate.toFixed(1)}%`],
        ["Completed", report.meta.completedResponses],
        ["Eligible population", `${report.meta.eligiblePopulation} · organizers excluded`],
        ["Substantive responses", report.meta.substantiveResponses],
        ["Developer", `${report.meta.developer.recorded} responses · ${report.meta.developer.eligiblePopulation} eligible`],
        ["Product manager", `${report.meta.pm.recorded} responses · ${report.meta.pm.eligiblePopulation} eligible`],
        ["Collection", "Nov 17–30, 2026"],
      ],
    },
    developer: {
      eyebrow: "DEVELOPER EXPERIENCE · FINAL Q4 2026",
      headline: "AI is embedded in engineering. Trust and verification now define the experience.",
      summary:
        "Developers report near-universal AI support and stronger confidence than in Q3. The next opportunity is to reduce verification cost, protect focus, and make codebase context and quality evidence easier to access.",
      rows: [
        ["Responses", report.meta.developer.recorded],
        ["Response rate", `${report.meta.developer.responseRate.toFixed(1)}%`],
        ["Completed", report.meta.developer.completed],
        ["Eligible population", `${report.meta.developer.eligiblePopulation} · four organizers excluded`],
        ["Substantive responses", report.meta.developer.substantive],
        ["Reported item bases", report.meta.developer.itemRange],
        ["Collection", "Nov 17–Dec 2, 2026"],
      ],
    },
    pm: {
      eyebrow: "PRODUCT MANAGER EXPERIENCE · FINAL Q4 2026",
      headline: "AI raises the quality of PM work. The operating system around it still lags.",
      summary:
        "Product managers report better deliverables and meaningful time savings. Verification, workload absorption, fragmented non-AI tools, and unclear priorities limit how much of that value reaches the broader work experience.",
      rows: [
        ["Responses", report.meta.pm.recorded],
        ["Response rate", `${report.meta.pm.responseRate.toFixed(1)}%`],
        ["Completed", report.meta.pm.completed],
        ["Eligible population", `${report.meta.pm.eligiblePopulation} · four organizers excluded`],
        ["Substantive responses", report.meta.pm.substantive],
        ["Reported item bases", report.meta.pm.itemRange],
        ["Collection", "Nov 17–Dec 2, 2026"],
      ],
    },
  };
  heroConfigs.combined = heroConfigs.global;
  const hero = heroConfigs[page] || heroConfigs.global;

  mount("#top", `
    <div class="hero-layout">
      <div>
        <div class="eyebrow">${escapeHtml(hero.eyebrow)}</div>
        <h1>${escapeHtml(hero.headline)}</h1>
        <p class="hero-summary">${escapeHtml(hero.summary)}</p>
        ${
          page === "developer" || page === "pm"
            ? `<div class="report-export-actions">
                <button class="print-button report-export-button" type="button" data-print>
                  <span>Export ${page === "developer" ? "developer" : "PM"} PDF</span>
                  <span aria-hidden="true">↗</span>
                </button>
              </div>`
            : ""
        }
      </div>
      ${
        hero.rows.length
          ? `<aside class="snapshot-card" aria-label="Report snapshot">
        <div class="snapshot-header">
          <span>${escapeHtml(report.meta.status)}</span>
          <time datetime="2026-11-30">${escapeHtml(report.meta.snapshot)}</time>
        </div>
        <dl class="snapshot-metrics">
          ${hero.rows
            .slice(0, 3)
            .map(
              ([label, value]) => `
                <div>
                  <dd>${escapeHtml(value)}</dd>
                  <dt>${escapeHtml(label).replace(" responses", "")}</dt>
                </div>
              `,
            )
            .join("")}
        </dl>
        <dl class="snapshot-meta">
          ${hero.rows
            .slice(3)
            .map(
              ([label, value]) =>
                `<div><dt>${escapeHtml(label)}</dt><dd>${escapeHtml(value)}</dd></div>`,
            )
            .join("")}
        </dl>
        <div class="report-status-notice">Collection closed · final results</div>
      </aside>`
          : ""
      }
    </div>
  `);

  const personaSummaryConfigs = {
    developer: {
      kicker: "01 · Developer summary",
      title: "Adoption is deep. Verification remains part of the work.",
      intro:
        "The developer survey shows stronger trust and sustained value, alongside persistent review cost, priority overload, and limited protected focus.",
      stats: [
        { persona: "Value", value: "96.8%", label: "say AI helps them get work done" },
        { persona: "Adoption", value: "82.7%", label: "report at least 75% of produced code is AI-assisted" },
        { persona: "Trust", value: "55.4%", label: "trust AI-generated code to be correct" },
        { persona: "Verification", value: "58.2%", label: "spend at least half of coding time reviewing AI code" },
      ],
      findings: [
        {
          number: "01",
          title: "AI support is now the default in artifact-producing work.",
          text: "97.7% of developers who wrote new code used AI; use is similarly high for tests, debugging, and documentation.",
        },
        {
          number: "02",
          title: "Trust improved materially, but remains conditional.",
          text: "Trust in AI-generated code rose 12.8 percentage points from Q3, while only 55.4% trust it to be correct.",
        },
        {
          number: "03",
          title: "Verification is a durable workload, not an edge case.",
          text: "58.2% spend at least half of coding time reviewing AI code and 53.6% rework finished AI code weekly or more.",
        },
        {
          number: "04",
          title: "The largest constraints sit outside the AI tool.",
          text: "Too many concurrent items leads developer friction at 59.2%; protected focus and manageable workload remain limited.",
        },
        {
          number: "05",
          title: "Tool satisfaction outpaces the broader experience.",
          text: "AI and developer-tool satisfaction is 97.1%, compared with 81.4% satisfaction with day-to-day engineering work.",
        },
        {
          number: "06",
          title: "Evidence and context are the clearest confidence levers.",
          text: "Developers prioritize automated checks, security evidence, and stronger alignment with codebase standards.",
        },
      ],
    },
    pm: {
      kicker: "01 · Product manager summary",
      title: "AI improves output. The surrounding PM system limits the gain.",
      intro:
        "The first PM baseline shows strong perceived quality and time benefits, balanced by substantial rework, verification needs, and weaker non-AI workflows.",
      stats: [
        { persona: "Quality", value: "93.9%", label: "report improved deliverable quality" },
        { persona: "Time", value: "78.2%", label: "of estimators report net weekly time savings" },
        { persona: "Rework", value: "66.2%", label: "say at least 26% of ready AI work needed substantial rework" },
        { persona: "Tools", value: "46.8%", label: "are satisfied with their non-AI tools" },
      ],
      findings: [
        {
          number: "01",
          title: "AI is most embedded in requirements and synthesis.",
          text: "93.4% use AI for requirements or user stories, with similarly high use in market analysis and customer synthesis.",
        },
        {
          number: "02",
          title: "Perceived quality gains are broad.",
          text: "93.9% report better deliverable quality and 88.5% report clearer or more useful requirements.",
        },
        {
          number: "03",
          title: "Saved time often becomes additional workload.",
          text: "Among PMs reporting time savings, 39.3% say most of it was absorbed by other requests or increased workload.",
        },
        {
          number: "04",
          title: "Useful output still requires active verification.",
          text: "71.4% of PMs who checked factual output found unsupported or invented claims at least sometimes.",
        },
        {
          number: "05",
          title: "Priority overload is the leading operating constraint.",
          text: "Unclear strategy or too many priorities is the top reported friction at 56.0%, ahead of tooling or rework.",
        },
        {
          number: "06",
          title: "The non-AI product-management environment is the weak link.",
          text: "AI-tool satisfaction reaches 87.2%, while satisfaction with planning, analytics, documentation, and collaboration tools is 46.8%.",
        },
      ],
    },
  };

  const summaryConfig = personaSummaryConfigs[page];
  const summaryStats = summaryConfig?.stats || report.headlineStats;
  const summaryFindings = summaryConfig?.findings || report.executiveFindings;

  mount(
    "#summary",
    page === "overview"
      ? `
        <div class="report-entry-grid">
          <a class="report-entry" href="./developer.html">
            <div class="report-entry-topline">
              <span>Developer Experience</span>
              <span>Q4 2026</span>
            </div>
            <h3>Adoption deepens; verification remains part of the work.</h3>
            <p>Explore AI adoption, trust, cognitive load, verification, satisfaction, friction, and Q3-to-Q4 movement.</p>
            <dl class="report-entry-metrics">
              <div><dd>${report.meta.developer.recorded}</dd><dt>responses</dt></div>
              <div><dd>${report.meta.developer.responseRate.toFixed(1)}%</dd><dt>response rate</dt></div>
            </dl>
            <span class="report-entry-link">Open developer report <span aria-hidden="true">→</span></span>
          </a>
          <a class="report-entry" href="./pm.html">
            <div class="report-entry-topline">
              <span>Product Manager Experience</span>
              <span>Q4 2026</span>
            </div>
            <h3>AI improves output; the surrounding PM system limits the gain.</h3>
            <p>Explore workflow adoption, quality, time savings, trust, rework, satisfaction, and operating constraints.</p>
            <dl class="report-entry-metrics">
              <div><dd>${report.meta.pm.recorded}</dd><dt>responses</dt></div>
              <div><dd>${report.meta.pm.responseRate.toFixed(1)}%</dd><dt>response rate</dt></div>
            </dl>
            <span class="report-entry-link">Open PM report <span aria-hidden="true">→</span></span>
          </a>
        </div>
      `
      : `
    ${sectionHeader(
      summaryConfig?.kicker || "01 · Executive summary",
      summaryConfig?.title || "What the current response set says",
      summaryConfig?.intro ||
        "This report leads with interpretation and action, then provides the detailed evidence from the final response set.",
    )}
    <div class="stat-grid">
      ${summaryStats
        .map(
          (stat) => `
            <article class="stat-card">
              <span class="stat-persona">${escapeHtml(stat.persona)}</span>
              <strong class="stat-value">${escapeHtml(stat.value)}</strong>
              <span class="stat-label">${escapeHtml(stat.label)}</span>
            </article>
          `,
        )
        .join("")}
    </div>
    <div class="finding-list">
      ${summaryFindings
        .map(
          (finding) => `
            <article class="finding">
              <span class="finding-number">${escapeHtml(finding.number)}</span>
              <div>
                <h3>${escapeHtml(finding.title)}</h3>
                <p>${escapeHtml(finding.text)}</p>
              </div>
            </article>
          `,
        )
        .join("")}
    </div>
    ${
      summaryConfig
        ? ""
        : `<section class="priority-panel">
            <div class="section-kicker">Proposed priorities · next 90 days</div>
            <h2>Act on the work system around AI, while making verification sustainable.</h2>
            <div class="priority-grid">
              ${report.priorities
                .map(
                  (priority) => `
                    <article class="priority">
                      <span class="priority-number">${escapeHtml(priority.number)}</span>
                      <div>
                        <h3>${escapeHtml(priority.title)}</h3>
                        <p>${escapeHtml(priority.text)}</p>
                      </div>
                    </article>
                  `,
                )
                .join("")}
            </div>
          </section>`
    }
  `,
  );

  const shared = report.crossPersona.sharedItem;
  mount(
    "#cross-persona",
    page === "overview"
      ? `
        <header class="overview-patterns-header">
          <span class="section-kicker">Cross-report synthesis</span>
          <h2>Patterns worth reading across both reports</h2>
          <p>These are interpretive themes—not pooled metrics or statistical comparisons. Read the underlying evidence within each survey report.</p>
        </header>
        <div class="shared-theme-grid">
          <article>
            <span>01</span>
            <h4>Verification remains human work</h4>
            <p>Both reports identify checking and correction as important, but they measure different activities and should not be combined.</p>
          </article>
          <article>
            <span>02</span>
            <h4>Operating constraints matter more than AI access</h4>
            <p>Priority overload, alignment, focus, and delivery capacity recur as constraints within each role’s own workflow.</p>
          </article>
          <article>
            <span>03</span>
            <h4>AI tools outperform the broader work experience</h4>
            <p>Both audiences rate AI support more positively than parts of the surrounding day-to-day system.</p>
          </article>
        </div>
      `
      : `
    ${sectionHeader(
      "02 · Cross-persona synthesis",
      "One shared signal, several analogous patterns",
      "Only one item is directly comparable across both instruments. Other views are shown side by side to reveal themes, not to imply identical measurement.",
    )}
    <div class="shared-item">
      <div class="shared-context">
        <div class="persona-label">Exact shared item</div>
        <h3>${escapeHtml(shared.title)}</h3>
        <p>${escapeHtml(shared.note)}</p>
      </div>
      <div>
        <span class="persona-label">Developer</span>
        <strong class="shared-value">${percent(shared.developer.value)}</strong>
        <span class="shared-base">${shared.developer.count} of ${shared.developer.base}</span>
      </div>
      <div>
        <span class="persona-label">Product manager</span>
        <strong class="shared-value">${percent(shared.pm.value)}</strong>
        <span class="shared-base">${shared.pm.count} of ${shared.pm.base}</span>
      </div>
    </div>
    <table class="comparison-table">
      <thead>
        <tr>
          <th>Theme</th>
          <th>Developer signal</th>
          <th>PM signal</th>
          <th>Comparability</th>
        </tr>
      </thead>
      <tbody>
        ${report.crossPersona.metrics
          .map(
            (row) => `
              <tr>
                <td>${escapeHtml(row.theme)}</td>
                <td>${escapeHtml(row.developer)}</td>
                <td>${escapeHtml(row.pm)}</td>
                <td><span class="compare-label">${escapeHtml(row.comparability)}</span></td>
              </tr>
            `,
          )
          .join("")}
      </tbody>
    </table>
  `,
  );

  mount("#developer", `
    <div class="persona-shell">
      ${personaHeader(
        page === "developer" ? "02 · Detailed developer results" : "03 · Developer experience",
        "Adoption deepens; trust improves; the verification burden remains.",
        "The second developer wave supports real trend reading where item wording stayed stable. The strongest Q4 addition is a deeper view of what drives trust and rework.",
        report.developer.recorded,
        report.meta.developer.substantive,
        report.developer.completed,
      )}
      <div class="chart-stack">
        ${report.developer.charts.map(chartCard).join("")}
      </div>
      <section class="trend-shell" id="developer-trends">
        <h3>Developer Q3 to Q4: directional movement</h3>
        <p>${escapeHtml(report.developer.trendTakeaway)}</p>
        ${trendTable(report.developer.trendRows)}
      </section>
    </div>
  `);

  mount("#pm", `
    <div class="persona-shell">
      ${personaHeader(
        page === "pm" ? "02 · Detailed PM results" : "04 · Product manager experience",
        "AI improves PM output, but it does not remove the need to check, correct, and prioritize.",
        "This is the PM baseline. It measures where AI fits in the workflow, how PMs experience its effects, and which constraints sit outside AI itself.",
        report.pm.recorded,
        report.meta.pm.substantive,
        report.pm.completed,
      )}
      <div class="chart-stack">
        ${report.pm.charts.map(chartCard).join("")}
      </div>
    </div>
  `);

  const methodologyRules = report.methodology.rules.filter(
    (rule) => page !== "pm" || !rule.startsWith("Q3–Q4 developer comparisons"),
  );
  const methodologyLimitations = report.methodology.limitations.filter((limitation) => {
    if (page === "developer") {
      return (
        !limitation.startsWith("PM estimates") &&
        !limitation.startsWith("The fielded PM export")
      );
    }
    if (page === "pm") {
      return !limitation.startsWith("Six developer work-mix");
    }
    return true;
  });

  mount("#methodology", `
    ${sectionHeader(
      page === "combined" ? "05 · Methodology & data notes" : "03 · Methodology & data notes",
      "How to read this final report",
      report.methodology.summary,
    )}
    <div class="privacy-callout">
      <strong>Privacy safeguard</strong>
      The source exports contain names, email addresses, IP addresses, coordinates,
      and response IDs. This website and PDF contain only de-identified aggregates and
      selected anonymized comments. Do not publish, archive, or distribute the raw CSV
      files with the report assets.
    </div>
    <div class="method-grid">
      <div>
        <h3>Calculation rules</h3>
        <ol class="method-list">
          ${methodologyRules.map((rule) => `<li>${escapeHtml(rule)}</li>`).join("")}
        </ol>
      </div>
      <div>
        <h3>Limitations</h3>
        <ol class="method-list">
          ${methodologyLimitations
            .map((limitation) => `<li>${escapeHtml(limitation)}</li>`)
            .join("")}
        </ol>
      </div>
    </div>
  `);

  const footerSnapshot = document.querySelector("[data-footer-snapshot]");
  if (footerSnapshot) {
    footerSnapshot.textContent = `Final results · ${report.meta.snapshot}`;
  }

  document.querySelectorAll("[data-page-link]").forEach((link) => {
    const isCurrent = link.dataset.pageLink === page;
    link.classList.toggle("is-active", isCurrent);
    if (isCurrent) link.setAttribute("aria-current", "page");
  });

  document.querySelector("[data-print]")?.addEventListener("click", () => {
    window.print();
  });

  const progressBar = document.querySelector(".scroll-progress");
  const updateScrollProgress = () => {
    const scrollable = document.documentElement.scrollHeight - window.innerHeight;
    const progress = scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0;
    progressBar?.style.setProperty("--scroll-progress", `${Math.min(100, progress)}%`);
  };

  updateScrollProgress();
  window.addEventListener("scroll", updateScrollProgress, { passive: true });

  const initialAnchor = window.location.hash.slice(1);
  if (initialAnchor) {
    window.requestAnimationFrame(() => {
      document.getElementById(initialAnchor)?.scrollIntoView();
    });
  }

  if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const revealTargets = document.querySelectorAll(
      ".section-header, .stat-card, .finding, .priority-panel, .shared-item, .comparison-table, .persona-overview, .chart-card, .trend-shell, .privacy-callout, .method-grid",
    );
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 },
    );

    revealTargets.forEach((target, index) => {
      target.classList.add("reveal-ready");
      target.style.transitionDelay = `${Math.min(index % 4, 3) * 45}ms`;
      revealObserver.observe(target);
    });
  }

  if (new URLSearchParams(window.location.search).has("print")) {
    document.body.classList.add("print-mode");
    if (page === "combined") {
      window.setTimeout(() => window.print(), 350);
    }
  }
})();

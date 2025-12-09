(function () {
  // ----- Auth (same pattern as other pages)
  if (sessionStorage.getItem("dhi_auth") !== "ok") {
    window.location.replace("login.html");
    return;
  }

  const PAGE_SIZE = 6;

  const CARDS = document.getElementById("cards");
  const COUNT = document.getElementById("countText");
  const PAGER = document.getElementById("pager");

  const SEARCH = document.getElementById("searchInput");
  const BTN_SEARCH = document.getElementById("searchBtn");

  // filters
  const F = {
    city: document.getElementById("f_city"),
    fun: document.getElementById("f_fn"),
    ind: document.getElementById("f_industry"),
    level: document.getElementById("f_level"),
    skills: document.getElementById("f_skills"),
    ctcMin: document.getElementById("f_ctcMin"),
    ctcMax: document.getElementById("f_ctcMax"),
    expMin: document.getElementById("f_expMin"),
    expMax: document.getElementById("f_expMax"),
    ageMin: document.getElementById("f_ageMin"),
    ageMax: document.getElementById("f_ageMax"),
    clear: document.getElementById("clearFilters"),
  };

  let all = [];
  let view = [];
  let page = 1;

  // Seed a couple of records if empty (for first-run visuals)
  function seedIfEmpty() {
    const k = "dhi_candidates";
    const arr = JSON.parse(localStorage.getItem(k) || "[]");
    if (arr.length) return;
    const sample = [
      {
        id: "CND-10001",
        fullName: "BHURLA SAPLAY",
        email: "bhurlasdw03@gmail.com",
        phone: "",
        city: "Barwani",
        state: "MP",
        expType: "Experienced",
        years: 7.7,
        expectedCTC: 655000,
        level: "Entry Level/Fresher",
        functional: "Banks/Insurance/Financial Services",
        industry: "Others",
        spec: "Corporate Sales, Other Sales/BusDev",
        address:
          "GRAM JHANGTA POST DHAWALI TEHASIL WARLA BARWANI 451666 MADHYA PRADESH",
        prefCities:
          "Delhi, Faridabad, Ghaziabad, Gurgaon, Noida/ Greater Noida",
        dob: "1986-10-21",
        summary:
          "Seasoned sales professional with strong corporate sales and business development experience.",
        education: "Graduation (10+2+3)",
        skills: "Sales, Communication, Negotiation",
        activeOn: "2025-10-31",
        modifiedOn: "2025-10-31",
      },
    ];
    localStorage.setItem(k, JSON.stringify(sample));
  }

  function load() {
    seedIfEmpty();
    all = JSON.parse(localStorage.getItem("dhi_candidates") || "[]");
    apply();
  }

  function apply() {
    const q = (SEARCH.value || "").toLowerCase().trim();
    const skillSet = (F.skills.value || "")
      .toLowerCase()
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);

    view = all.filter((c) => {
      // search text
      const t = `${c.fullName || ""} ${c.email || ""} ${c.phone || ""} ${
        c.city || ""
      } ${c.state || ""} ${c.functional || ""} ${c.industry || ""} ${
        c.skills || ""
      }`.toLowerCase();
      const okQ = q.length < 3 ? true : t.includes(q);

      // city
      const okCity = F.city.value
        ? String(c.city || "")
            .toLowerCase()
            .includes(F.city.value.toLowerCase())
        : true;

      // functional / industry
      const okFn = F.fun.value
        ? String(c.functional || "")
            .toLowerCase()
            .includes(F.fun.value.toLowerCase())
        : true;
      const okInd = F.ind.value
        ? String(c.industry || "")
            .toLowerCase()
            .includes(F.ind.value.toLowerCase())
        : true;

      // level
      const okLvl = F.level.value
        ? String(c.level || "") === F.level.value
        : true;

      // skills (every typed skill must appear in candidate skills)
      const candSkills = String(c.skills || "").toLowerCase();
      const okSkills = skillSet.length
        ? skillSet.every((s) => candSkills.includes(s))
        : true;

      // ctc
      const ctc = Number(c.expectedCTC || 0);
      const cMin = Number(F.ctcMin.value || 0);
      const cMax = Number(F.ctcMax.value || 0);
      const okCtc = (!cMin || ctc >= cMin) && (!cMax || ctc <= cMax);

      // exp
      const yrs = Number(c.years || 0);
      const eMin = Number(F.expMin.value || 0);
      const eMax = Number(F.expMax.value || 0);
      const okExp = (!eMin || yrs >= eMin) && (!eMax || yrs <= eMax);

      // age (approx from dob)
      let age = 0;
      if (c.dob) {
        const bd = new Date(c.dob);
        const diff = Date.now() - bd.getTime();
        age = Math.floor(diff / (1000 * 60 * 60 * 24 * 365.25));
      }
      const aMin = Number(F.ageMin.value || 0);
      const aMax = Number(F.ageMax.value || 0);
      const okAge = (!aMin || age >= aMin) && (!aMax || age <= aMax);

      return (
        okQ &&
        okCity &&
        okFn &&
        okInd &&
        okLvl &&
        okSkills &&
        okCtc &&
        okExp &&
        okAge
      );
    });

    page = 1;
    render();
  }

  function escape(s) {
    return String(s || "").replace(
      /[&<>"']/g,
      (m) =>
        ({
          "&": "&amp;",
          "<": "&lt;",
          ">": "&gt;",
          '"': "&quot;",
          "'": "&#39;",
        }[m])
    );
  }
  const fmtINR = (n) =>
    n
      ? `₹ ${Number(n).toLocaleString("en-IN", { maximumFractionDigits: 0 })}`
      : "—";

  function render() {
    const start = (page - 1) * PAGE_SIZE;
    const slice = view.slice(start, start + PAGE_SIZE);

    CARDS.innerHTML =
      slice
        .map((c) => {
          const initials = escape(
            (c.fullName || "NA")
              .split(" ")
              .map((p) => p[0])
              .slice(0, 2)
              .join("")
              .toUpperCase()
          );
          const exp = c.years || 0 ? `${c.years} Yrs` : "Fresher";
          const ctc = fmtINR(c.expectedCTC);
          const city = escape(c.city || "—");
          const lvl = escape(c.level || "Entry Level/Fresher");

          return `
      <article class="card">
        <div class="cand-head">
          <div class="avatar">${initials}</div>
          <div class="cand-info">
            <h3>${escape(c.fullName || "-")}</h3>
            <div class="muted">
              <span>📧 <a href="mailto:${escape(c.email || "")}">${escape(
            c.email || ""
          )}</a></span>
            </div>
            <div class="meta">
              <span class="dot">⌛ ${exp}</span>
              <span class="dot">₹ ${ctc.replace("₹ ", "")}</span>
              <span class="dot">📍 ${city}</span>
              <span class="dot badge">${lvl}</span>
            </div>
          </div>
        </div>

        <div class="blocks">
          <div class="block">
            <div><strong>Functional Area:</strong> ${escape(
              c.functional || "—"
            )}</div>
            <div><strong>Industry:</strong> ${escape(c.industry || "—")}</div>
            <div><strong>Specialization:</strong> ${escape(c.spec || "—")}</div>
          </div>

          <div class="block">
            <div><strong>Address:</strong> ${escape(c.address || "—")}</div>
            <div><strong>Preferred:</strong> ${escape(
              c.prefCities || "—"
            )}</div>
            <div><strong>DOB:</strong> ${
              c.dob ? new Date(c.dob).toLocaleDateString() : "—"
            }</div>
          </div>

          <div class="block">
            <details>
              <summary><strong>Summary</strong></summary>
              <div style="margin-top:8px">${escape(c.summary || "—")}</div>
            </details>
            <details>
              <summary><strong>Educational Details</strong></summary>
              <div style="margin-top:8px">${escape(c.education || "—")}</div>
            </details>
            <details>
              <summary><strong>Additional Details</strong></summary>
              <div style="margin-top:8px"><strong>Skills:</strong> ${escape(
                c.skills || "—"
              )}</div>
            </details>
          </div>
        </div>

        <div class="actions">
          <button class="btn btn-primary" data-open="candidate">＋ Add Approach</button>
          <button class="btn btn-outline">View History</button>
        </div>

        <div class="muted" style="margin-top:8px">
          Active: ${escape(c.activeOn || "—")} &nbsp;&nbsp; Modified: ${escape(
            c.modifiedOn || "—"
          )}
        </div>
      </article>`;
        })
        .join("") ||
      `<div class="muted">No candidates match your filters.</div>`;

    COUNT.textContent = `Showing ${Math.min(
      start + slice.length,
      view.length
    )} of ${view.length} candidates`;
    renderPager();
  }

  function renderPager() {
    const pages = Math.max(1, Math.ceil(view.length / PAGE_SIZE));
    let html = "";
    for (let i = 1; i <= pages; i++) {
      html += `<button class="page-btn ${
        i === page ? "active" : ""
      }" data-page="${i}">${i}</button>`;
    }
    PAGER.innerHTML = html;
  }

  // events
  PAGER.addEventListener("click", (e) => {
    const b = e.target.closest("[data-page]");
    if (!b) return;
    page = Number(b.getAttribute("data-page")) || 1;
    render();
  });

  BTN_SEARCH.addEventListener("click", apply);
  SEARCH.addEventListener("keydown", (e) => {
    if (e.key === "Enter") apply();
  });

  Object.values(F).forEach((el) => {
    if (!el || el.id === "clearFilters") return;
    el.addEventListener("input", () => {
      page = 1;
      apply();
    });
  });
  F.clear.addEventListener("click", () => {
    Object.values(F).forEach((el) => {
      if (el && el.tagName) el.value = "";
    });
    page = 1;
    apply();
  });

  // listen for saves from modal (and cross-tab updates)
  window.addEventListener("dhi:candidates:changed", load);
  window.addEventListener("storage", (e) => {
    if (e.key === "dhi_candidates") load();
  });

  // header menus + sidebar toggle via layout.js helpers
  if (window.__layout) window.__layout.wireCommonHeader();

  load();
})();

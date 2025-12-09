(function () {
  const GRID = document.getElementById("jobsGrid");
  const COUNT = document.getElementById("jobsCount");
  const FILTER = document.getElementById("filterStatus");
  const SEARCH = document.getElementById("searchJobs");
  const PAGER = document.getElementById("pager");

  const PAGE_SIZE = 12;
  let jobs = [];
  let filtered = [];
  let page = 1;

  function seedIfEmpty() {
    const k = "dhi_jobs";
    let arr = JSON.parse(localStorage.getItem(k) || "[]");
    if (arr.length === 0) {
      arr = [
        {
          id: "JOB-1",
          title: "Customer Care Executive",
          company: "Altruist Technologies Private Limited",
          location: "Hosur Rd, Bommanahalli, Bengaluru",
          status: "Published",
          type: "Full-time",
          mode: "on-site",
          openings: 25,
          postedOn: "2025-11-01",
        },
        {
          id: "JOB-2",
          title: "Customer Support Executive – International (Voice Process)",
          company: "Alldigi Tech Limited",
          location: "Velachery, Chennai",
          status: "Published",
          type: "Full-time",
          mode: "on-site",
          openings: 50,
          postedOn: "2025-10-28",
        },
        {
          id: "JOB-3",
          title: "Customer Support Officer – International (Non-Voice Process)",
          company: "Alldigi Tech Limited",
          location: "Velachery, Chennai",
          status: "Published",
          type: "Full-time",
          mode: "on-site",
          openings: 50,
          postedOn: "2025-10-28",
        },
      ];
      localStorage.setItem(k, JSON.stringify(arr));
    }
  }

  function load() {
    seedIfEmpty();
    jobs = JSON.parse(localStorage.getItem("dhi_jobs") || "[]");
    applyFilters();
  }

  function applyFilters() {
    const q = (SEARCH.value || "").toLowerCase().trim();
    const s = FILTER.value;
    filtered = jobs.filter((j) => {
      const text = `${j.title} ${j.company} ${j.location}`.toLowerCase();
      const okQ = q ? text.includes(q) : true;
      const okS = s === "all" ? true : j.status === s;
      return okQ && okS;
    });
    COUNT.textContent = filtered.length;
    page = 1;
    render();
  }

  function viewSlice() {
    const start = (page - 1) * PAGE_SIZE;
    return filtered.slice(start, start + PAGE_SIZE);
  }

  function render() {
    const slice = viewSlice();
    GRID.innerHTML =
      slice.map(cardHTML).join("") || `<div class="muted">No jobs found.</div>`;
    renderPager();
  }

  function renderPager() {
    const total = Math.ceil(filtered.length / PAGE_SIZE) || 1;
    let html = "";
    for (let i = 1; i <= total; i++) {
      html += `<button class="page-btn ${
        i === page ? "active" : ""
      }" data-page="${i}">${i}</button>`;
    }
    PAGER.innerHTML = html;
  }

  function cardHTML(j) {
    const when = j.postedOn
      ? new Date(j.postedOn).toLocaleDateString("en-GB")
      : "—";
    return `
    <article class="card-job">
      <div class="card-top">
        <span class="badge-green">${j.status || "Published"}</span>
        <div class="meta"><span class="pill">👥 0</span><span class="pill">👤 0</span></div>
      </div>
      <h3 style="margin:0 0 6px;font-weight:900">${escapeHTML(j.title)}</h3>
      <div class="muted" style="font-weight:700">${escapeHTML(j.company)}</div>
      <div class="meta">
        <span class="pill">📍 ${escapeHTML(j.location)}</span>
        <span class="pill">🕒 ${escapeHTML(j.type)}</span>
        <span class="pill">🏢 ${escapeHTML(j.mode || "on-site")}</span>
      </div>
      <div class="meta" style="margin-top:6px">
        <span>Openings: <strong>${j.openings || 1}</strong></span>
        <span style="margin-left:auto">📅 ${when}</span>
      </div>
      <div class="card-foot">
        <button class="btn-outline" data-view="${j.id}">View Details →</button>
      </div>
    </article>`;
  }

  function escapeHTML(s) {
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

  FILTER.addEventListener("change", applyFilters);
  SEARCH.addEventListener("input", applyFilters);
  PAGER.addEventListener("click", (e) => {
    const b = e.target.closest("[data-page]");
    if (!b) return;
    page = Number(b.getAttribute("data-page")) || 1;
    render();
  });

  // listen to event from modal to refresh automatically
  window.addEventListener("dhi:jobs:changed", load);

  load();
})();

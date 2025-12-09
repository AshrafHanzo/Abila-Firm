/* assets/modals.js */
(function () {
  // avoid multiple injections across pages
  if (document.getElementById("globalOverlay")) return;

  // tiny helpers
  const $ = (sel) => document.querySelector(sel);
  const $$ = (sel) => Array.from(document.querySelectorAll(sel));
  const $id = (id) => document.getElementById(id);

  // --- modal HTML (single overlay with 3 modals) ---
  const html = `
  <div class="overlay" id="globalOverlay" aria-modal="true" role="dialog">
    <!-- Candidate -->
    <div class="modal" id="modalCandidate" hidden>
      <div class="m-head">
        <h3 class="m-title">Add Candidate</h3>
        <button class="btn" data-close title="Close">Close</button>
      </div>
      <div class="m-body">
        <form id="formCandidate" class="grid-2" novalidate>
          <div class="field"><label>Full Name *</label><input id="c_fullName" required></div>
          <div class="field"><label>Email *</label><input id="c_email" type="email" required></div>
          <div class="field"><label>Phone *</label><input id="c_phone" type="tel" pattern="[0-9]{10}" required></div>
          <div class="field"><label>City</label><input id="c_city"></div>
          <div class="field"><label>State</label><input id="c_state"></div>
          <div class="field"><label>Experience Type</label><select id="c_expType"><option>Fresher</option><option>Experienced</option></select></div>
          <div class="field"><label>No. of Years</label><input id="c_years" type="number" step="0.5" min="0" value="0"></div>
          <div class="field"><label>Highest Qualification</label>
            <select id="c_qual">
              <option>B.Tech</option><option>B.E</option><option>B.Sc</option><option>B.Com</option>
              <option>MBA</option><option>MCA</option><option>M.Tech</option><option>Diploma</option>
              <option>12th Pass</option><option>10th Pass</option><option>Other</option>
            </select>
          </div>
          <div class="field" style="grid-column:1/-1"><label>Key Skills</label><input id="c_skills" placeholder="Python, SQL, Excel"></div>
          <div class="field"><label>Source</label><select id="c_source"><option>LinkedIn</option><option>Ads</option><option>Referral</option><option>Other</option></select></div>
          <div class="field"><label>Status</label><select id="c_status"><option>Active</option><option>Inactive</option></select></div>
        </form>
      </div>
      <div class="m-foot">
        <button class="btn" data-close>Cancel</button>
        <button class="btn btn-primary" id="saveCandidate">Save Candidate</button>
      </div>
    </div>

    <!-- Job -->
    <div class="modal" id="modalJob" hidden>
      <div class="m-head">
        <h3 class="m-title">Add Job</h3>
        <button class="btn" data-close title="Close">Close</button>
      </div>
      <div class="m-body">
        <form id="formJob" class="grid-2" novalidate>
          <div class="field"><label>Job Title *</label><input id="j_title" required></div>
          <div class="field"><label>Company *</label><input id="j_company" required></div>
          <div class="field"><label>Location *</label><input id="j_location" required></div>
          <div class="field"><label>Status *</label><select id="j_status"><option>Published</option><option>Draft</option><option>Closed</option></select></div>
          <div class="field"><label>Employment Type *</label><select id="j_type"><option>Full-time</option><option>Part-time</option><option>Contract</option><option>Internship</option></select></div>
          <div class="field"><label>Work Mode *</label><select id="j_mode"><option>on-site</option><option>hybrid</option><option>remote</option></select></div>
          <div class="field"><label>Openings *</label><input id="j_openings" type="number" min="1" value="1" required></div>
          <div class="field"><label>Posted On *</label><input id="j_posted" type="date" required></div>
          <div class="field" style="grid-column:1/-1"><label>Description</label><textarea id="j_desc"></textarea></div>
        </form>
      </div>
      <div class="m-foot">
        <button class="btn" data-close>Cancel</button>
        <button class="btn btn-primary" id="saveJob">Save Job</button>
      </div>
    </div>

    <!-- Recruiter -->
    <div class="modal" id="modalRecruiter" hidden>
      <div class="m-head">
        <h3 class="m-title">Add Recruiter</h3>
        <button class="btn" data-close title="Close">Close</button>
      </div>
      <div class="m-body">
        <form id="formRecruiter" class="grid-2" novalidate>
          <div class="field"><label>Full Name *</label><input id="r_name" required></div>
          <div class="field"><label>Email *</label><input id="r_email" type="email" required></div>
          <div class="field"><label>Phone *</label><input id="r_phone" type="tel" pattern="[0-9]{10}" required></div>
          <div class="field"><label>Location</label><input id="r_loc"></div>
          <div class="field"><label>Status</label><select id="r_status"><option>Active</option><option>Inactive</option></select></div>
          <div class="field"><label>Role</label><select id="r_role"><option>HM</option><option>Recruiter</option></select></div>
        </form>
      </div>
      <div class="m-foot">
        <button class="btn" data-close>Cancel</button>
        <button class="btn btn-primary" id="saveRecruiter">Save Recruiter</button>
      </div>
    </div>
  </div>`;

  document.body.insertAdjacentHTML("beforeend", html);

  // refs
  const overlay = $id("globalOverlay");
  const modalMap = {
    candidate: $id("modalCandidate"),
    job: $id("modalJob"),
    recruiter: $id("modalRecruiter"),
  };

  // open/close
  function show(which) {
    Object.values(modalMap).forEach((m) => m.setAttribute("hidden", ""));
    const box = modalMap[which];
    if (!box) return;
    box.removeAttribute("hidden");
    overlay.classList.add("show");

    // default posted date for Jobs
    const posted = $id("j_posted");
    if (which === "job" && posted && !posted.value) {
      posted.value = new Date().toISOString().slice(0, 10);
    }

    // focus first input
    const first = box.querySelector("input,select,textarea,button");
    if (first) first.focus();
  }
  function hide() {
    overlay.classList.remove("show");
  }

  // delegate clicks
  document.addEventListener("click", (e) => {
    const opener = e.target.closest("[data-open]");
    const closer = e.target.closest("[data-close]");
    if (opener) {
      e.preventDefault();
      const which = opener.getAttribute("data-open");
      show(which);
    }
    if (closer || e.target === overlay) {
      hide();
    }
  });

  // Esc to close
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && overlay.classList.contains("show")) hide();
  });

  // persist helper
  const push = (key, obj) => {
    try {
      const arr = JSON.parse(localStorage.getItem(key) || "[]");
      arr.unshift(obj);
      localStorage.setItem(key, JSON.stringify(arr));
    } catch {
      localStorage.setItem(key, JSON.stringify([obj]));
    }
  };

  // --- Save handlers ---
  $id("saveCandidate").addEventListener("click", () => {
    const f = $id("formCandidate");
    if (!f.reportValidity()) return;
    push("dhi_candidates", {
      id: `CND-${Date.now()}`,
      fullName: $id("c_fullName").value.trim(),
      email: $id("c_email").value.trim(),
      phone: $id("c_phone").value.trim(),
      city: $id("c_city").value.trim(),
      state: $id("c_state").value.trim(),
      expType: $id("c_expType").value,
      years: Number($id("c_years").value || 0),
      qualification: $id("c_qual").value,
      skills: $id("c_skills").value.trim(),
      source: $id("c_source").value,
      status: $id("c_status").value,
      dateAdded: new Date().toISOString().slice(0, 10),
    });
    hide();
    alert("✅ Candidate saved (demo).");
  });

  $id("saveJob").addEventListener("click", () => {
    const f = $id("formJob");
    if (!f.reportValidity()) return;
    const payload = {
      id: `JOB-${Date.now()}`,
      title: $id("j_title").value.trim(),
      company: $id("j_company").value.trim(),
      location: $id("j_location").value.trim(),
      status: $id("j_status").value,
      type: $id("j_type").value,
      mode: $id("j_mode").value,
      openings: Number($id("j_openings").value || 1),
      postedOn: $id("j_posted").value,
      desc: $id("j_desc").value.trim(),
    };
    push("dhi_jobs", payload);
    // make Jobs page refresh if it's open
    window.dispatchEvent(new CustomEvent("dhi:jobs:changed"));
    hide();
    alert("✅ Job saved (demo).");
  });

  $id("saveRecruiter").addEventListener("click", () => {
    const f = $id("formRecruiter");
    if (!f.reportValidity()) return;
    push("dhi_recruiters", {
      id: `RC-${Date.now()}`,
      name: $id("r_name").value.trim(),
      email: $id("r_email").value.trim(),
      phone: $id("r_phone").value.trim(),
      location: $id("r_loc").value.trim(),
      status: $id("r_status").value,
      role: $id("r_role").value,
    });
    hide();
    alert("✅ Recruiter saved (demo).");
  });

  // expose a tiny API if you ever want to open from JS
  window.DHI = window.DHI || {};
  window.DHI.openModal = show;
})();

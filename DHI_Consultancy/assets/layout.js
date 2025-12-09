<script>
/* assets/layout.js */
(function(){
  // Auth guard (optional; remove if you don't need it on a page)
  if (sessionStorage.getItem('dhi_auth') !== 'ok' && !/login\.html$/i.test(location.pathname)) {
    // window.location.replace('login.html');
  }

  const appRoot = document.getElementById('appRoot') || document.body;
  const btnCollapse = document.getElementById('btnCollapse');
  if (btnCollapse) btnCollapse.addEventListener('click',()=>appRoot.classList.toggle('collapsed'));

  function bindMenu(btnId, menuId){
    const btn = document.getElementById(btnId), menu = document.getElementById(menuId);
    if(!btn || !menu) return;
    btn.addEventListener('click', (e)=>{
      e.stopPropagation();
      document.querySelectorAll('.menu.open').forEach(m=>m.classList.remove('open'));
      menu.classList.toggle('open');
    });
    document.addEventListener('click', (e)=>{ if(!btn.contains(e.target)) menu.classList.remove('open'); });
  }
  bindMenu('btnBell','menuBell');
  bindMenu('btnAdmin','menuAdmin');
  bindMenu('btnProfile','menuProfile');

  const logout = document.getElementById('btnLogout');
  if (logout) logout.addEventListener('click',()=>{
    sessionStorage.removeItem('dhi_auth'); location.href='login.html';
  });

  // helper to set active nav item from any page
  window.DHI = window.DHI || {};
  window.DHI.setActive = function(key){
    const map = {
      dashboard:'navDashboard',
      jobs:'navJobs',
      candidates:'navCandidates',
      viewapps:'navViewApps',
      interviews:'navInterviews',
      reports:'navReports'
    };
    const id = map[key]; if(!id) return;
    document.querySelectorAll('.nav a').forEach(a=>a.classList.remove('active'));
    const el = document.getElementById(id); if(el) el.classList.add('active');
  };
})();
</script>

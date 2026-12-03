let toastT;
function toast(msg){
  const t = document.getElementById('toast');
  if (!t) return;
  t.querySelector('span').textContent = msg;
  t.classList.add('show');
  clearTimeout(toastT);
  toastT = setTimeout(() => t.classList.remove('show'), 2600);
}

function go(h){
  if (h.startsWith('#')) location.hash = h;
  else location.href = h;
}

function setErr(k, on){
  const w = document.getElementById('w' + k), m = document.getElementById('e' + k);
  if (!w) return;
  w.classList.toggle('err', on);
  m.classList.toggle('hidden', !on);
  if (k === 'e') w.querySelector('.end')?.classList.toggle('hidden', !on);
}

const htmlEl = s => {
  const t = document.createElement('template');
  t.innerHTML = s.trim();
  return t.content.firstChild;
};

function setSessionUser(u){
  if (window.S) S.user = u;
  try { localStorage.setItem('vp_user', JSON.stringify(u)); } catch(e) {}
}

addEventListener('online', () => document.getElementById('offline')?.classList.add('hidden'));
addEventListener('offline', () => document.getElementById('offline')?.classList.remove('hidden'));
(function(){
  const box = document.getElementById('idx');
  if (!box) return;
  const pnl = box.querySelector('.panel');
  box.querySelector('button').onclick = () => pnl.classList.toggle('hidden');
  pnl.onclick = e => { if (e.target.closest('a')) pnl.classList.add('hidden'); };
})();

(function(){
  function setMenu(open){
    const b = document.querySelector('.hamburguesa'), m = document.getElementById('menu-movil'), f = document.querySelector('.menu-fondo');
    if (!b || !m || !f) return;
    m.hidden = !open; f.hidden = !open;
    b.setAttribute('aria-expanded', String(open));
    b.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
  }
  document.addEventListener('click', e => {
    if (e.target.closest('.hamburguesa')) { setMenu(document.getElementById('menu-movil')?.hidden); return; }
    if (e.target.closest('.menu-fondo') || e.target.closest('#menu-movil a, #menu-movil button')) setMenu(false);
  });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });
  addEventListener('resize', () => { if (innerWidth > 1180) setMenu(false); });
})();

(function(){
  const modal = document.getElementById('loginModal');
  if (!modal) return;
  let role = 'pro';
  const form = modal.querySelector('form'), err = document.getElementById('lerr');
  const setRole = r => {
    role = r;
    modal.querySelectorAll('[data-r]').forEach(b => b.classList.toggle('on', b.dataset.r === r));
  };
  const openModal = () => {
    form.reset();
    err.classList.add('hidden');
    setRole('pro');
    modal.classList.remove('hidden');
    modal.querySelector('#le').focus();
  };
  const closeModal = () => modal.classList.add('hidden');

  document.addEventListener('click', e => { if (e.target.closest('[data-act="login"]')) openModal(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && !modal.classList.contains('hidden')) closeModal(); });
  modal.querySelectorAll('[data-r]').forEach(b => b.onclick = () => setRole(b.dataset.r));
  modal.querySelector('[data-x]').onclick = closeModal;
  modal.onclick = e => { if (e.target === modal) closeModal(); };
  form.onsubmit = e => {
    e.preventDefault();
    const em = modal.querySelector('#le').value.trim(), pw = modal.querySelector('#lp').value;
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(em) || pw.length < 6) { err.classList.remove('hidden'); return; }
    const name = em.split('@')[0].replace(/[._]/g, ' ').replace(/\b\w/g, c => c.toUpperCase());
    setSessionUser({name, email: em, role});
    closeModal();
    go(role === 'cui' ? 'cuidador.html#/cui/companero' : 'profesional.html#/pro/inicio');
  };
})();

(function(){
  const regForm = document.getElementById('registro');
  if (!regForm) return;
  const $ = s => document.querySelector(s), $$ = s => document.querySelectorAll(s);
  const d = {name:'', email:'', pass:'', role:'pro'};

  try { const s = JSON.parse(sessionStorage.getItem('vp_draft') || 'null'); if (s) Object.assign(d, s); } catch(e) {}
  const guardar = () => { try { sessionStorage.setItem('vp_draft', JSON.stringify({name:d.name, email:d.email, role:d.role})); } catch(e) {} };

  $('#rn').value = d.name;
  $('#re').value = d.email;
  const pintarRol = () => $$('.role[data-role]').forEach(b => b.classList.toggle('on', b.dataset.role === d.role));
  pintarRol();

  $('#rn').oninput = e => { d.name = e.target.value; guardar(); setErr('n', false); };
  $('#re').oninput = e => { d.email = e.target.value; guardar(); setErr('e', false); };
  $('#rp').oninput = e => { d.pass = e.target.value; setErr('p', false); };
  $('#tgp').onclick = () => {
    const i = $('#rp'), show = i.type === 'password';
    i.type = show ? 'text' : 'password';
    $('#tgp .ic-eye').classList.toggle('hidden', show);
    $('#tgp .ic-eye-off').classList.toggle('hidden', !show);
  };
  $$('.role[data-role]').forEach(b => b.onclick = () => { d.role = b.dataset.role; guardar(); pintarRol(); });

  regForm.onsubmit = e => {
    e.preventDefault();
    const okN = d.name.trim().length >= 3, okE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(d.email.trim()), okP = d.pass.length >= 6;
    setErr('n', !okN); setErr('e', !okE); setErr('p', !okP);
    if (okN && okE && okP) { guardar(); location.hash = '#terminos'; }
  };

  $('#acc').onchange = e => { $('#done').disabled = !e.target.checked; $('#accNote').classList.toggle('hidden', e.target.checked); };
  $('#done').onclick = () => {
    if (!d.email.trim()) { toast('Primero completa tus datos del paso 1'); location.hash = '#registro'; return; }
    setSessionUser({name:d.name.trim(), email:d.email.trim(), role:d.role});
    try { sessionStorage.removeItem('vp_draft'); sessionStorage.setItem('vp_toast', '¡Cuenta creada! Bienvenido a Voz Propia'); } catch(e) {}
    go(d.role === 'cui' ? 'cuidador.html#/cui/companero' : 'profesional.html#/pro/inicio');
  };
  addEventListener('hashchange', () => scrollTo(0, 0));
})();

const P = {
  arrowR:'<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>',
  arrowL:'<path d="M19 12H5"/><path d="m12 19-7-7 7-7"/>',
  chevR:'<path d="m9 18 6-6-6-6"/>', chevD:'<path d="m6 9 6 6 6-6"/>', chevU:'<path d="m18 15-6-6-6 6"/>',
  check:'<path d="M20 6 9 17l-5-5"/>',
  msg:'<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/><path d="M8 9h8"/><path d="M8 13h5"/>',
  clip:'<rect x="8" y="2" width="8" height="4" rx="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><path d="M9 14h6"/><path d="M12 17v-6"/>',
  grid:'<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/>',
  star:'<path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>',
  sliders:'<path d="M21 4h-7"/><path d="M10 4H3"/><path d="M21 12h-9"/><path d="M8 12H3"/><path d="M21 20h-5"/><path d="M12 20H3"/><path d="M14 2v4"/><path d="M8 10v4"/><path d="M16 18v4"/>',
  user:'<path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',
  users:'<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
  food:'<path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2"/><path d="M7 2v20"/><path d="M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7"/>',
  pin:'<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>',
  smile:'<circle cx="12" cy="12" r="10"/><path d="M8 14s1.5 2 4 2 4-2 4-2"/><path d="M9 9h.01"/><path d="M15 9h.01"/>',
  vol:'<path d="M11 5 6 9H2v6h4l5 4V5z"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/>',
  eye:'<path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/>',
  eyeOff:'<path d="M9.88 9.88a3 3 0 1 0 4.24 4.24"/><path d="M10.73 5.08A10.43 10.43 0 0 1 12 5c7 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68"/><path d="M6.61 6.61A13.53 13.53 0 0 0 2 12s3 7 10 7a9.74 9.74 0 0 0 5.39-1.61"/><path d="m2 2 20 20"/>',
  alert:'<circle cx="12" cy="12" r="10"/><path d="M12 8v4"/><path d="M12 16h.01"/>',
  info:'<circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/>',
  camera:'<path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z"/><circle cx="12" cy="13" r="3"/>',
  search:'<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
  drop:'<path d="M12 22a7 7 0 0 0 7-7c0-2-1-3.9-3-5.5s-3.5-4-4-6.5c-.5 2.5-2 4.9-4 6.5C6 11.1 5 13 5 15a7 7 0 0 0 7 7z"/>',
  help:'<circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><path d="M12 17h.01"/>',
  bath:'<path d="M9 6 6.5 3.5a1.5 1.5 0 0 0-1-.5C4.68 3 4 3.68 4 4.5V17a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-5"/><path d="M10 5 8 7"/><path d="M2 12h20"/><path d="M7 19v2"/><path d="M17 19v2"/>',
  bed:'<path d="M2 4v16"/><path d="M2 8h18a2 2 0 0 1 2 2v10"/><path d="M2 17h20"/><path d="M6 8v9"/>',
  glass:'<path d="M15.2 22H8.8a2 2 0 0 1-2-1.79L5 3h14l-1.81 17.21A2 2 0 0 1 15.2 22Z"/><path d="M6 12a5 5 0 0 1 6 0 5 5 0 0 0 6 0"/>',
  save:'<path d="M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z"/><path d="M17 21v-7a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v7"/><path d="M7 3v4a1 1 0 0 0 1 1h7"/>',
  wifiOff:'<path d="M12 20h.01"/><path d="M8.5 16.43a5 5 0 0 1 7 0"/><path d="M5 12.86a10 10 0 0 1 5.17-2.69"/><path d="M19 12.86a10 10 0 0 0-2-1.52"/><path d="M2 8.82a15 15 0 0 1 4.18-2.64"/><path d="M22 8.82a15 15 0 0 0-11.29-3.76"/><path d="m2 2 20 20"/>',
  chart:'<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M9 17v-4"/><path d="M12 17V9"/><path d="M15 17v-6"/>',
  plus:'<path d="M5 12h14"/><path d="M12 5v14"/>',
  dots:'<circle cx="5" cy="12" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/>',
  layers:'<path d="m12 2 10 5-10 5L2 7l10-5z"/><path d="m2 17 10 5 10-5"/><path d="m2 12 10 5 10-5"/>',
  heart:'<path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/>',
  logout:'<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><path d="m16 17 5-5-5-5"/><path d="M21 12H9"/>',
  copy:'<rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>',
  link:'<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>'
};
const ic = (n, s='') => `<svg class="i" viewBox="0 0 24 24" style="${s}">${P[n]}</svg>`;
const esc = s => String(s).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));

const AFASIAS = [
  ['Broca','Habla poco fluida; comprensión relativamente conservada.'],
  ['Wernicke','Habla fluida con dificultades de comprensión.'],
  ['Anómica','Dificultad para encontrar las palabras adecuadas.'],
  ['Global','Dificultades graves de expresión y comprensión.']
];
const S = {
  user: null,
  patients: [],
  companion: {id:'', name:'', age:'', dep:'', dx:'', sev:'', photo:null},
  contact: {}, board: {}, obs: {}, seenObs: {}, voc: {}, logs: {}, cells: {}, bshow: {},
};
const genId = () => 'VP_' + Math.random().toString(36).slice(2, 8).toUpperCase();
const cleanLinkId = raw => String(raw || '').trim().replace(/[^a-zA-Z0-9_]/g, '');
const findP = id => S.patients.find(p => p.id === id) || S.companion;
const first = p => p.name.split(' ')[0] || 'tu compañero';
const contactOf = p => S.contact[p.id] ||= {tel:'', dir:'', fam:'', famTel:''};
const obsOf = p => S.obs[p.id] ||= [];
const MES = ['ene','feb','mar','abr','may','jun','jul','ago','set','oct','nov','dic'];

try { const u = localStorage.getItem('vp_user'); if (u) S.user = JSON.parse(u); } catch(e) {}
const saveUser = () => { try { localStorage.setItem('vp_user', JSON.stringify(S.user)); } catch(e) {} };

const DKEYS = ['patients','companion','contact','board','obs','voc','logs','cells','bshow'];
function reloadData(){
  try {
    const d = JSON.parse(localStorage.getItem('vp_data') || 'null');
    if (d) DKEYS.forEach(k => { if (d[k]) S[k] = d[k]; });
  } catch(e) {}
}
reloadData();
if (S.companion?.name && !S.companion.id) S.companion.id = genId();

function syncLinked(from){
  if (!S.companion?.id) return;
  const pat = S.patients.find(x => x.id === S.companion.id);
  if (!pat) return;
  const fields = ['name', 'age', 'dep', 'dx', 'sev', 'photo'];
  if (from === 'cui') {
    fields.forEach(k => { if (S.companion[k] !== '' && S.companion[k] !== null && S.companion[k] !== undefined) pat[k] = S.companion[k]; });
  } else {
    fields.forEach(k => { if (pat[k] !== '' && pat[k] !== null && pat[k] !== undefined) S.companion[k] = pat[k]; });
  }
}

const isLinkedId = id => Boolean(id && S.companion?.id === id && S.patients.some(x => x.id === id));

function findLinkedSource(rawId){
  reloadData();
  const cid = cleanLinkId(rawId);
  if (!cid) return null;
  const low = cid.toLowerCase();
  if (S.companion?.id && S.companion.id.toLowerCase() === low) return { id: S.companion.id, data: S.companion, from: 'cui' };
  const pat = S.patients.find(x => x.id && x.id.toLowerCase() === low);
  if (pat) return { id: pat.id, data: pat, from: 'pro' };
  return { id: cid, data: null, from: null };
}

const saveData = () => {
  syncLinked(PAGE.role === 'cui' ? 'cui' : 'pro');
  try { localStorage.setItem('vp_data', JSON.stringify(Object.fromEntries(DKEYS.map(k => [k, S[k]])))); }
  catch(e) { toast('No hay espacio para guardar más fotos'); }
};
addEventListener('pagehide', saveData);
addEventListener('storage', e => { if (e.key === 'vp_data') { reloadData(); render(true); } });

const DIAS = ['Dom','Lun','Mar','Mié','Jue','Vie','Sáb'];
const uid = () => Math.random().toString(36).slice(2, 9);
const vocOf = p => S.voc[p.id] ||= {cats:[], picts:[]};
const logsOf = p => S.logs[p.id] ||= [];
const hhmm = ts => new Date(ts).toTimeString().slice(0, 5);
const day0 = d => new Date(d.getFullYear(), d.getMonth(), d.getDate());
const inRange = (ts, a, b) => { const d = day0(new Date(ts)); return d >= day0(a) && d <= day0(b); };
const ymd = d => d.getFullYear() + '-' + String(d.getMonth()+1).padStart(2,'0') + '-' + String(d.getDate()).padStart(2,'0');
const phrasesOf = p => [...logsOf(p)].sort((a,b) => b.ts - a.ts).map(x => ({...x, h:hhmm(x.ts)}));
const tally = (L, key) => Object.entries(L.reduce((a,x) => (a[x[key]] = (a[x[key]]||0) + 1, a), {})).sort((a,b) => b[1] - a[1]);
const range7 = (off=0) => { const e = day0(new Date()); e.setDate(e.getDate() - off); const b = new Date(e); b.setDate(e.getDate() - 6); return [b, e]; };
const fmtR = (a, b) => `${a.getDate()} ${MES[a.getMonth()]} – ${b.getDate()} ${MES[b.getMonth()]} ${b.getFullYear()}`;
const sameDay = (a,b) => a && b && a.toDateString() === b.toDateString();
const fmt = d => `${d.getDate()} ${MES[d.getMonth()]} ${d.getFullYear()}`;

function copyText(text, onDone){
  if (!text) return;
  const fallback = () => {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand('copy'); toast('ID copiado al portapapeles'); onDone?.(); }
    catch(e) { toast('No se pudo copiar el ID'); }
    ta.remove();
  };
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).then(() => { toast('ID copiado al portapapeles'); onDone?.(); }).catch(fallback);
  } else {
    fallback();
  }
}

function usage(p, a, b){
  const L = logsOf(p).filter(x => inRange(x.ts, a, b));
  const days = [...Array(7)].map((_, i) => { const d = new Date(a); d.setDate(a.getDate() + i); return d; });
  return {L, days, vals: days.map(d => L.filter(x => sameDay(new Date(x.ts), d)).length), pics: tally(L,'t').slice(0,5), cats: tally(L,'c').slice(0,5)};
}

function readImg(file, max, cb){
  if (!file) return; if (file.size > 8e6) return toast('La foto supera los 8 MB');
  const r = new FileReader();
  r.onload = () => {
    const im = new Image(); im.onerror = () => toast('No se pudo leer la imagen');
    im.onload = () => {
      const k = Math.min(1, max / Math.max(im.width, im.height)), c = document.createElement('canvas');
      c.width = Math.round(im.width*k); c.height = Math.round(im.height*k);
      c.getContext('2d').drawImage(im, 0, 0, c.width, c.height); cb(c.toDataURL('image/jpeg', .75));
    };
    im.src = r.result;
  };
  r.readAsDataURL(file);
}

const photo = (src, size, alt='') => src ? `<img class="photo" src="${src}" alt="${esc(alt)}" width="${size}" height="${size}" style="width:${size}px;height:${size}px">`
  : `<span class="photo" style="width:${size}px;height:${size}px;display:grid;place-items:center;background:var(--blue-100);color:var(--blue);font-weight:600;font-size:${size/2.6}px">${esc(alt).split(' ').map(w=>w[0]).slice(0,2).join('')}</span>`;

function crumb(parts){
  return `<div class="crumb">${parts.map((p,i) => (i ? '<span class="sep">/</span>' : '') + (p[1] ? `<a href="${p[1]}">${p[0]}</a>` : `<span>${p[0]}</span>`)).join('')}</div>`;
}

const FICH_TABS = [['datos','Datos Personales'],['tablero','Tablero'],['vocabulario','Vocabulario'],['seguimiento','Seguimiento']];
function ficha(p, tab, sub, crumbLabel){
  const pro = S.user?.role !== 'cui';
  const base = pro ? `#/pro/p/${p.id}/` : '#/cui/';
  const label = FICH_TABS.find(t => t[0] === tab)?.[1] || '';
  const cr = pro ? [['Inicio','#/pro/inicio'],['Mis Pacientes','#/pro/pacientes'],[p.name, base+'datos'],[crumbLabel || label]]
                 : [['Inicio','#/cui/inicio'],['Mi compañero','#/cui/companero'],[crumbLabel || label]];
  return `<div class="topback">${crumb(cr)}
      <a class="btn btn-gray" href="${pro ? '#/pro/pacientes' : '#/cui/companero'}">${ic('arrowL','width:18px;height:18px')} ${pro ? 'Volver a Mis Pacientes' : 'Volver a mi compañero'}</a></div>
    <div class="fhead">${photo(p.photo, 80, p.name)}<div>
      <div class="eyebrow">${pro ? 'PACIENTE' : 'MI COMPAÑERO'}</div><h1>${esc(p.name)}</h1><div class="sub">${sub}</div></div></div>
    <nav class="ftabs">${FICH_TABS.map(([k,l]) => `<a href="${base+k}" class="${k===tab?'on':''}">${l}</a>`).join('')}</nav>`;
}

let ACTIVE = '';
const appBar = active => { ACTIVE = active; return ''; };
const V = {};
const PAGE = {role:null};
const curP = () => PAGE.role === 'cui' ? S.companion : findP((location.hash || '').split('/')[3]);
let ROUTES = [], DEFAULT = '#/', BIND = () => {}, CUR = null;

function render(keepScroll){
  saveData();
  let h = location.hash; if (!h.startsWith('#/')) h = CUR || DEFAULT;
  const r = ROUTES.find(([re]) => re.test(h)); if (!r) { location.hash = DEFAULT; return; }
  CUR = h;
  const y = scrollY, t = document.createElement('template'); t.innerHTML = r[1](h.match(r[0]));
  const mn = t.content.querySelector('main'), host = document.getElementById('contenido');
  host.className = mn.className; host.innerHTML = mn.innerHTML;
  document.querySelectorAll('[data-nav]').forEach(a => a.classList.toggle('on', a.dataset.nav === ACTIVE));
  document.title = r[2] + ' · Voz Propia';
  BIND();
  scrollTo(0, keepScroll ? y : 0);
}
addEventListener('hashchange', () => { if (!location.hash || location.hash.startsWith('#/')) render(); });

function startApp(cfg){
  PAGE.role = cfg.role; ROUTES = cfg.routes; DEFAULT = cfg.def; BIND = cfg.bind;
  if (S.user?.role !== cfg.role) { S.user = {...(S.user||{name:'',email:''}), role:cfg.role}; saveUser(); }
  render();
  try { const m = sessionStorage.getItem('vp_toast'); if (m) { sessionStorage.removeItem('vp_toast'); setTimeout(() => toast(m), 100); } } catch(e) {}
}

V.datos = (p) => {
  const pro = S.user?.role !== 'cui', c = contactOf(p), linked = isLinkedId(p.id);
  const idCard = p.id ? `<section class="card" id="linkIdBox" style="padding:24px 32px;margin-bottom:24px">
    <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:16px">
      <div>
        <div style="display:flex;align-items:center;gap:10px"><span class="lbl" style="margin:0">ID de vinculación</span>${linked ? '<span class="pill green">Conectado</span>' : ''}</div>
        <p class="muted" style="font-size:14px;margin-top:6px">${pro ? 'Comparte este ID con el cuidador para vincular este perfil.' : 'Comparte este ID con el profesional para vincular este perfil.'}</p>
      </div>
      <div style="display:flex;align-items:center;gap:10px">
        <input class="field" id="pidVal" value="${esc(p.id)}" readonly aria-label="ID de vinculación" style="font-family:monospace;font-weight:700;width:160px;height:44px;text-align:center;letter-spacing:.5px;background:var(--g50)">
        <button type="button" class="btn btn-out" id="copyPid" style="height:44px;padding:0 18px;font-size:14px">${ic('copy','width:16px;height:16px')} Copiar ID</button>
      </div>
    </div>
  </section>` : `<section class="card" id="linkIdBox" style="padding:24px 32px;margin-bottom:24px">
    <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:16px">
      <div>
        <span class="lbl" style="margin:0">ID de vinculación</span>
        <p class="muted" style="font-size:14px;margin-top:6px">Crea primero el perfil en «Mi compañero» para generar su ID de conexión.</p>
      </div>
      <a class="btn btn-blue" href="#/cui/companero" style="height:44px;padding:0 20px;font-size:14px">Crear perfil</a>
    </div>
  </section>`;

  return `${appBar(pro?'pac':'comp')}
<main class="wrap nar">${ficha(p,'datos',[p.age ? p.age+' años' : '', p.dep ? 'Dependencia '+p.dep.toLowerCase() : ''].filter(Boolean).join(' · ') || 'Información personal, clínica y de contacto')}
  ${idCard}
  <section class="card dx"><h2>Diagnóstico clínico</h2><p class="sub" style="margin-top:6px">${pro ? 'Define el tipo de afasia y el nivel de severidad del paciente.' : 'Diagnóstico registrado por el equipo profesional.'}</p>
    <div class="cols">
      <div><span class="lbl">Tipo de Afasia</span>
        <div class="sel" id="selDx"><button type="button" class="head" ${pro?'':'disabled'}><span id="dxv">${p.dx || 'Selecciona un tipo'}</span>${pro?ic('chevD'):''}</button>
          <div class="opts hidden">${AFASIAS.map(([n,d]) => `<button type="button" class="opt ${n===p.dx?'on':''}" data-v="${n}"><span><b>${n}</b><small>${d}</small></span>${n===p.dx?ic('check','color:var(--blue)'):''}</button>`).join('')}</div></div>
        <p class="muted" style="font-size:14px;margin-top:12px" id="dxdesc">${AFASIAS.find(a=>a[0]===p.dx)?.[1] || ''}</p></div>
      <div><span class="lbl">Nivel de Severidad</span>
        <div class="seg" id="seg">${['Leve','Moderado','Severo'].map(s => `<button type="button" ${pro?'':'disabled'} class="${s===p.sev?'on':''}" data-v="${s}">${s}${s===p.sev?ic('check','width:18px;height:18px'):''}</button>`).join('')}</div>
        <p class="sub" style="font-size:15px;margin-top:22px">Selecciona el nivel que mejor refleje la valoración clínica actual.</p>
        <div class="info">${ic('info','color:var(--g600)')}<div><b>Valoración individual</b><p>Actualiza estos datos cuando cambie la situación clínica del paciente.</p></div></div></div>
    </div></section>
  <form class="card contact" id="fContact" style="margin-top:24px">
    <h2>Datos de contacto</h2>
    <div class="two"><div><label class="lbl" for="ct">Teléfono</label><input class="field" id="ct" value="${esc(c.tel)}"></div>
      <div><label class="lbl" for="cd">Dirección</label><input class="field" id="cd" value="${esc(c.dir)}"></div></div>
    <hr><h2>Familiar de emergencia</h2>
    <div class="two"><div><label class="lbl" for="cf">Nombre</label><input class="field" id="cf" value="${esc(c.fam)}"></div>
      <div><label class="lbl" for="cft">Teléfono</label><input class="field" id="cft" value="${esc(c.famTel)}"></div></div>
  </form>
  <div class="saverow"><button class="btn btn-green" id="saveContact">Guardar Cambios</button></div>
</main>`; };

function bindDatos(){
  const $ = s => document.querySelector(s), $$ = s => document.querySelectorAll(s);
  if ($('#copyPid')){
    $('#copyPid').onclick = () => {
      const val = $('#pidVal')?.value || '';
      copyText(val, () => {
        const btn = $('#copyPid');
        if (btn) {
          btn.innerHTML = `${ic('check','width:16px;height:16px')} Copiado`;
          setTimeout(() => { if (document.body.contains(btn)) btn.innerHTML = `${ic('copy','width:16px;height:16px')} Copiar ID`; }, 1800);
        }
      });
    };
  }
  if ($('#saveContact')){
    $('#saveContact').onclick = () => { const p = curP();
      Object.assign(contactOf(p), {tel:$('#ct').value, dir:$('#cd').value, fam:$('#cf').value, famTel:$('#cft').value});
      if (PAGE.role !== 'cui'){ const dx = $('#dxv').textContent, sv = $('#seg .on'); if (AFASIAS.some(a => a[0] === dx)) p.dx = dx; if (sv) p.sev = sv.dataset.v; }
      saveData(); toast('Datos actualizados'); };
  }
  if ($('#selDx')){
    const p = curP(), st = {dx:p.dx, sev:p.sev}, sel = $('#selDx');
    sel.querySelector('.head').onclick = () => { sel.classList.toggle('open'); sel.querySelector('.opts').classList.toggle('hidden'); $('#dxdesc').classList.toggle('hidden', sel.classList.contains('open')); sel.querySelector('.head svg')?.replaceWith(htmlEl(ic(sel.classList.contains('open')?'chevU':'chevD'))); };
    sel.querySelectorAll('.opt').forEach(o => o.onclick = () => { st.dx = o.dataset.v; $('#dxv').textContent = st.dx; $('#dxdesc').textContent = AFASIAS.find(a=>a[0]===st.dx)?.[1] || '';
      sel.querySelectorAll('.opt').forEach(x => { x.classList.toggle('on', x===o); x.querySelector('svg')?.remove(); }); o.insertAdjacentHTML('beforeend', ic('check','color:var(--blue)'));
      sel.classList.remove('open'); sel.querySelector('.opts').classList.add('hidden'); $('#dxdesc').classList.remove('hidden'); sel.querySelector('.head svg')?.replaceWith(htmlEl(ic('chevD'))); });
    $$('#seg button').forEach(b => b.onclick = () => { st.sev = b.dataset.v; $$('#seg button').forEach(x => { x.classList.toggle('on', x===b); x.querySelector('svg')?.remove(); }); b.insertAdjacentHTML('beforeend', ic('check','width:18px;height:18px')); });
  }
}

V.tablero = (p) => { const pro = S.user?.role !== 'cui', sel = S.board[p.id] || 3; const opt = n => `<button class="board ${n===sel?'on':''}" data-n="${n}"><span class="ok">${ic('check','width:16px;height:16px;stroke-width:3')}</span><h3>${n} × ${n}</h3>
  <div class="mini" style="grid-template-columns:repeat(${n},${({2:80,3:50,4:36})[n]}px)">${('<i style="height:'+({2:80,3:50,4:36})[n]+'px"></i>').repeat(n*n)}</div><small>${n===sel?'Seleccionado':n*n+' casillas'}</small></button>`;
  return `${appBar(pro?'pac':'comp')}
<main class="wrap nar">${ficha(p,'tablero','Tablero de comunicación','Tablero')}
  ${pro ? `<h2 style="font-size:28px">Tamaño del tablero</h2>
  <p class="sub" style="margin-top:12px;line-height:26px">Elige cuántas casillas se mostrarán en el tablero de comunicación del paciente.<br>Un tablero con menos casillas ofrece botones más grandes y fáciles de pulsar.</p>
  <div class="boards" id="boards">${[2,3,4].map(opt).join('')}</div>
  <div style="display:flex;gap:24px;margin-top:32px;align-items:center"><div class="syncnote"><i>i</i>Se aplicará en el móvil del paciente al sincronizar</div>
    <button class="btn btn-green" id="saveBoard" style="width:192px">Guardar</button></div>
  <hr style="border:0;border-top:1px solid var(--g200);margin:40px 0 32px">` : ''}
  <h2 style="font-size:28px">Vista del tablero</h2>
  <p class="sub" style="margin-top:12px;line-height:26px">Toca una casilla para colocar un pictograma del vocabulario${pro ? '' : '. El tamaño lo define el equipo profesional'}.</p>
  <div id="bpv"></div>
  <div class="showrow"><button type="button" class="btn btn-green" id="showBoard">Mostrar</button></div>
</main>`; };

function boardHTML(p, n){
  const v = vocOf(p), c = S.cells[p.id] ||= {}; let filled = 0, h = '';
  for (let r = 0; r < n; r++) for (let k = 0; k < n; k++){ const x = v.picts.find(q => q.id === c[r + '-' + k]); if (x) filled++;
    h += x ? `<button type="button" class="bcell" data-cell="${r}-${k}">${x.img ? `<img src="${x.img}" alt="">` : `<span class="ph">${ic('msg','width:30px;height:30px')}</span>`}<b>${esc(x.label)}</b></button>`
           : `<button type="button" class="bcell empty" data-cell="${r}-${k}">${ic('plus','width:26px;height:26px')}<small>Vacía</small></button>`; }
  const full = filled === n * n;
  return `<div class="bstat"><b>${filled} de ${n*n} casillas ocupadas</b><span class="pill ${full?'green':'orange'}">${full?'Tablero completo':'Tablero incompleto'}</span></div>
    <div class="bgrid" style="grid-template-columns:repeat(${n},1fr)">${h}</div>`;
}
function placeFirst(p, id){
  const n = S.board[p.id] || 3, c = S.cells[p.id] ||= {};
  for (let r = 0; r < n; r++) for (let k = 0; k < n; k++) if (!c[r + '-' + k]){ c[r + '-' + k] = id; return true; }
  return false;
}
function pickModal(p, key, done){
  const v = vocOf(p), c = S.cells[p.id] ||= {}, cur = c[key], [r, k] = key.split('-').map(Number);
  const tile = x => `<button type="button" class="vt ${x.id===cur?'sel':''}" data-pk="${x.id}">${x.img ? `<img src="${x.img}" alt="">` : `<span class="ph">${ic('msg','width:26px;height:26px')}</span>`}<b style="font-size:13px">${esc(x.label)}</b></button>`;
  const groups = v.cats.map(ca => ({ca, L:v.picts.filter(x => x.cat === ca.id)})).filter(g => g.L.length);
  const el = htmlEl(`<div class="modal-bg"><div class="card modal">
    <h2 class="brand-font" style="font-size:24px">Colocar pictograma</h2><p class="sub" style="margin:6px 0 12px">Fila ${r+1}, columna ${k+1}</p>
    <div class="pick">${groups.length ? groups.map(g => `<h4 style="margin:14px 0 8px">${esc(g.ca.name)}</h4><div class="pickgrid">${g.L.map(tile).join('')}</div>`).join('')
      : '<p class="muted">Aún no hay pictogramas. Créalos en la pestaña Vocabulario.</p>'}</div>
    <div style="display:flex;gap:12px;justify-content:flex-end;margin-top:20px">${cur ? '<button type="button" class="btn btn-out" data-rm>Quitar del tablero</button>' : ''}<button type="button" class="btn btn-ghost" data-x>Cancelar</button></div></div></div>`);
  el.querySelector('[data-x]').onclick = () => el.remove();
  el.onclick = e => { if (e.target === el) el.remove(); };
  el.querySelector('[data-rm]')?.addEventListener('click', () => { delete c[key]; saveData(); el.remove(); done(); });
  el.querySelectorAll('[data-pk]').forEach(b => b.onclick = () => { Object.keys(c).forEach(q => { if (c[q] === b.dataset.pk) delete c[q]; }); c[key] = b.dataset.pk; saveData(); el.remove(); done(); toast('Pictograma colocado en el tablero'); });
  document.body.appendChild(el);
}

const boardFilled = (p, n) => { const v = vocOf(p), c = S.cells[p.id] || {}; let f = 0;
  for (let r = 0; r < n; r++) for (let k = 0; k < n; k++) if (v.picts.some(q => q.id === c[r + '-' + k])) f++; return f; };
function showBoardFull(p, n){
  const v = vocOf(p), c = S.cells[p.id] ||= {};
  (S.bshow[p.id] ||= []).push({ts:Date.now(), n}); saveData();
  let cells = '';
  for (let r = 0; r < n; r++) for (let k = 0; k < n; k++){ const x = v.picts.find(q => q.id === c[r + '-' + k]);
    cells += x ? `<div class="fsb-cell">${x.img ? `<img src="${x.img}" alt="">` : `<span class="ph">${ic('msg','width:44px;height:44px')}</span>`}<b>${esc(x.label)}</b></div>` : '<div class="fsb-cell empty"></div>'; }
  const el = htmlEl(`<div class="fsb" role="dialog" aria-modal="true" aria-label="Tablero de comunicación a pantalla completa">
    <div class="fsb-bar"><span>Tablero de comunicación</span><button type="button" class="fsb-x" aria-label="Cerrar tablero"><svg class="i" viewBox="0 0 24 24"><path d="M18 6 6 18M6 6l12 12"/></svg>Cerrar</button></div>
    <div class="fsb-grid" style="grid-template-columns:repeat(${n},1fr);grid-template-rows:repeat(${n},1fr)">${cells}</div></div>`);
  let closed = false;
  const close = () => { if (closed) return; closed = true;
    document.removeEventListener('keydown', onKey); document.removeEventListener('fullscreenchange', onFs);
    if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
    el.remove(); document.body.classList.remove('fsb-open'); toast('Uso del tablero registrado en Seguimiento'); };
  const onKey = e => { if (e.key === 'Escape') close(); };
  const onFs = () => { if (!document.fullscreenElement) close(); };
  el.querySelector('.fsb-x').onclick = close;
  document.addEventListener('keydown', onKey);
  document.body.appendChild(el); document.body.classList.add('fsb-open');
  el.querySelector('.fsb-x').focus();
  if (el.requestFullscreen) el.requestFullscreen().then(() => document.addEventListener('fullscreenchange', onFs)).catch(() => {});
}

function bindTablero(){
  const $ = s => document.querySelector(s), $$ = s => document.querySelectorAll(s);
  if ($('#bpv')){
    const p = curP(); let n = S.board[p.id] || 3;
    const draw = () => { $('#bpv').innerHTML = boardHTML(p, n); $$('[data-cell]').forEach(b => b.onclick = () => pickModal(p, b.dataset.cell, draw)); $('#showBoard').disabled = !boardFilled(p, n); };
    draw();
    $('#showBoard').onclick = () => showBoardFull(p, n);
    if ($('#boards')){
      $$('.board').forEach(b => b.onclick = () => { n = +b.dataset.n; $$('.board').forEach(x => { const k = +x.dataset.n; x.classList.toggle('on', k===n); x.querySelector('small').textContent = k===n ? 'Seleccionado' : k*k+' casillas'; }); draw(); });
      $('#saveBoard').onclick = () => { S.board[p.id] = n; saveData(); toast(`Tablero de ${n} × ${n} guardado`); };
    }
  }
}

V.vocabulario = (p) => { const pro = S.user?.role !== 'cui', sub = S.vsub || 'tablero'; return `${appBar(pro?'pac':'comp')}
<main class="wrap nar">${ficha(p,'vocabulario','Pictogramas y categorías')}
  <div class="mob">${vBody(p, sub)}</div>
</main>`; };

function vBody(p, sub){
  const v = vocOf(p), cat = v.cats.find(c => c.id === S.vcat), cols = S.board[p.id] || 3;
  const photoBtns = (a, b) => `<div class="vrow"><label class="btn btn-out">Tomar foto<input type="file" accept="image/*" capture="environment" hidden id="${a}"></label><label class="btn btn-out">Elegir de la galería<input type="file" accept="image/*" hidden id="${b}"></label></div>`;
  if (sub === 'nuevacat') return `<form class="vform" id="fCat"><h3>Nueva categoría</h3>
    <label class="lbl" for="cname">Nombre</label><input class="field" id="cname" maxlength="30" placeholder="Ej.: Mi casa">
    <label class="lbl" style="margin-top:14px">Foto de portada</label><div class="vpre" id="cpre">${ic('camera','width:32px;height:32px')}</div>${photoBtns('cf1','cf2')}
    <p class="hint" id="chint">El nombre es obligatorio</p>
    <div class="vrow"><button type="button" class="btn btn-gray" data-vs="tablero">Cancelar</button><button class="btn btn-green" id="csave" disabled>Guardar</button></div></form>`;
  if (sub === 'nuevo') return `<form class="vform" id="fPict"><h3>Agregar pictograma</h3>
    <div class="vpre" id="ppre">${ic('camera','width:32px;height:32px')}</div>${photoBtns('pf1','pf2')}
    <label class="lbl" for="plabel" style="margin-top:14px">Etiqueta</label><input class="field" id="plabel" maxlength="30" placeholder="Ej.: Mi taza">
    <label class="lbl" for="pcat" style="margin-top:14px">Categoría</label>
    ${v.cats.length ? `<select class="field" id="pcat"><option value="" disabled ${S.vcat?'':'selected'}>Selecciona</option>${v.cats.map(c => `<option value="${c.id}" ${c.id===S.vcat?'selected':''}>${esc(c.name)}</option>`).join('')}</select>`
      : `<input type="hidden" id="pcat" value=""><p class="muted" style="font-size:14px">Aún no hay categorías. <a href="javascript:void 0" data-vs="nuevacat" style="color:var(--blue);font-weight:600">Crear categoría</a></p>`}
    <label class="chk" style="margin-top:14px"><input type="checkbox" id="pplace"><span>Colocar en el tablero</span></label>
    <p class="hint" id="phint">La etiqueta es obligatoria</p>
    <div class="vrow"><button type="button" class="btn btn-gray" data-vs="tablero">Cancelar</button><button class="btn btn-green" id="psave" disabled>Guardar</button></div></form>`;
  const tile = x => `<div class="vt pt ${S.vsel===x.id?'sel':''}" data-pid="${x.id}" draggable="true">${x.img ? `<img src="${x.img}" alt="">` : `<span class="ph">${ic('msg','width:30px;height:30px')}</span>`}<b>${esc(x.label)}</b><label class="rp" title="Cambiar foto">${ic('camera','width:16px;height:16px')}<input type="file" accept="image/*" hidden data-rp="${x.id}"></label></div>`;
  if (cat){ const L = v.picts.filter(x => x.cat === cat.id);
    return `<div class="vhead"><button class="btn btn-gray" data-vs="tablero" data-vc="" style="height:40px">${ic('arrowL','width:16px;height:16px')} Categorías</button><h3>${esc(cat.name)}</h3></div>
    ${L.length ? `<div class="vgrid" style="grid-template-columns:repeat(${cols},1fr)">${L.map(tile).join('')}</div><p class="muted" style="font-size:13px;margin-top:14px">Toca un pictograma para seleccionarlo. Arrástralo para cambiar su posición.</p>`
      : `<div class="card emptybox" style="padding:32px 16px"><h3 style="font-size:18px">Esta categoría está vacía</h3><p class="muted">Agrega un pictograma con tu propia foto.</p></div>`}
    <button class="btn btn-blue" data-vs="nuevo" style="width:100%;margin-top:18px">Agregar pictograma</button>`; }
  return `<div class="vhead"><h3>Vocabulario</h3></div>
    ${v.cats.length ? `<div class="vgrid" style="grid-template-columns:repeat(2,1fr)">${v.cats.map(c => `<button type="button" class="vt ct" data-cid="${c.id}">${c.cover ? `<img src="${c.cover}" alt="">` : `<span class="ph">${ic('grid','width:30px;height:30px')}</span>`}<b>${esc(c.name)}</b><small>${v.picts.filter(x => x.cat === c.id).length} pictogramas</small></button>`).join('')}</div>`
      : `<div class="card emptybox" style="padding:32px 16px"><div class="ico">${ic('grid')}</div><h3 style="font-size:18px">Aún no hay categorías</h3><p class="muted">Crea una categoría para empezar.</p></div>`}
    <div class="vrow" style="margin-top:18px"><button class="btn btn-out" data-vs="nuevacat">Nueva categoría</button><button class="btn btn-blue" data-vs="nuevo">Agregar pictograma</button></div>`;
}

function bindVocabulario(){
  const $ = s => document.querySelector(s), $$ = s => document.querySelectorAll(s);
  if ($('.mob')){
    const p = curP(), v = vocOf(p);
    $$('[data-vs]').forEach(a => a.onclick = () => { S.vsub = a.dataset.vs; if ('vc' in a.dataset) S.vcat = a.dataset.vc || null; render(true); });
    $$('.ct').forEach(b => b.onclick = () => { S.vcat = b.dataset.cid; render(true); });
    let drag = null;
    $$('.pt').forEach(t => {
      t.onclick = e => { if (e.target.closest('.rp')) return; const x = v.picts.find(q => q.id === t.dataset.pid), c = v.cats.find(q => q.id === x.cat);
        S.vsel = x.id; $$('.pt').forEach(q => q.classList.toggle('sel', q === t)); logsOf(p).push({ts:Date.now(), t:x.label, c:c ? c.name : ''}); saveData(); };
      t.ondragstart = () => drag = t.dataset.pid; t.ondragover = e => e.preventDefault();
      t.ondrop = e => { e.preventDefault(); if (!drag || drag === t.dataset.pid) return; const a = v.picts.findIndex(q => q.id === drag), b = v.picts.findIndex(q => q.id === t.dataset.pid);
        v.picts.splice(b, 0, v.picts.splice(a, 1)[0]); saveData(); render(true); }; });
    $$('[data-rp]').forEach(i => i.onchange = () => readImg(i.files[0], 320, d => { v.picts.find(x => x.id === i.dataset.rp).img = d; saveData(); render(true); toast('Foto actualizada'); }));
    if ($('#fPict')){
      let img = null;
      const upd = () => { const l = $('#plabel').value.trim(), c = $('#pcat').value; $('#psave').disabled = !(img && l && c);
        $('#phint').textContent = !l ? 'La etiqueta es obligatoria' : !img ? 'Elige una foto para continuar' : !c ? 'Selecciona una categoría' : ''; };
      ['pf1','pf2'].forEach(id => $('#'+id).onchange = e => readImg(e.target.files[0], 320, d => { img = d; $('#ppre').innerHTML = `<img src="${d}" alt="">`; upd(); }));
      $('#plabel').oninput = upd; $('#pcat').onchange = upd;
      $('#fPict').onsubmit = e => { e.preventDefault(); const l = $('#plabel').value.trim(), c = $('#pcat').value; if (!(img && l && c)) return;
        const id = uid(); v.picts.push({id, label:l, img, cat:c}); const ok = !$('#pplace').checked || placeFirst(p, id); saveData(); S.vsub = 'tablero'; S.vcat = c; render(); toast(ok ? 'Pictograma guardado' : 'Pictograma guardado. El tablero está completo'); };
    }
    if ($('#fCat')){
      let cover = null; const upd = () => { const n = $('#cname').value.trim(); $('#csave').disabled = !n; $('#chint').textContent = n ? '' : 'El nombre es obligatorio'; };
      ['cf1','cf2'].forEach(id => $('#'+id).onchange = e => readImg(e.target.files[0], 320, d => { cover = d; $('#cpre').innerHTML = `<img src="${d}" alt="">`; }));
      $('#cname').oninput = upd;
      $('#fCat').onsubmit = e => { e.preventDefault(); const n = $('#cname').value.trim(); if (!n) return;
        const c = {id:uid(), name:n, cover}; v.cats.push(c); saveData(); S.vsub = 'tablero'; S.vcat = c.id; render(); toast('Categoría creada'); };
    }
  }
}

V.perfil = () => { const u = S.user || {}; return `${appBar('perfil')}
<main class="wrap"><h1 class="h1" style="margin:40px 0 24px">Perfil</h1>
  <div class="card" style="padding:32px;max-width:720px">
    <div style="display:flex;gap:20px;align-items:center"><span class="avatar-btn" style="width:72px;height:72px;margin:0">${ic('user','width:32px;height:32px')}</span>
      <div><b style="font-size:22px">${esc(u.name || 'Sin nombre')}</b><p class="muted">${esc(u.email || '')}</p><span class="pill blue" style="margin-top:8px">${u.role==='cui'?'Cuidador':'Enfermero / Terapeuta'}</span></div></div>
    <hr style="border:0;border-top:1px solid var(--g200);margin:28px 0">
    <div style="display:flex;gap:12px;flex-wrap:wrap"><button class="btn btn-out" id="logout">${ic('logout','width:18px;height:18px')}Cerrar sesión</button></div></div>
</main>`; };

function bindPerfil(){
  const $ = s => document.querySelector(s);
  if ($('#logout')){
    $('#logout').onclick = () => { S.user = null; try { localStorage.removeItem('vp_user'); } catch(e) {} go('index.html'); };
  }
}

const wrap = (t, n) => { const out = []; let cur = ''; String(t).split(' ').forEach(w => { if ((cur + ' ' + w).trim().length > n) { out.push(cur); cur = w; } else cur = (cur + ' ' + w).trim(); }); out.push(cur); return out; };
function makePDF(lines){
  const per = 52, pages = []; for (let i = 0; i < lines.length; i += per) pages.push(lines.slice(i, i + per));
  const enc = t => t.replace(/[“”]/g,'"').replace(/[‘’]/g,"'").replace(/[–—·]/g,'-').replace(/[^\x20-\xFF]/g,'?').replace(/\\/g,'\\\\').replace(/\(/g,'\\(').replace(/\)/g,'\\)');
  const o = ['', '<< /Type /Catalog /Pages 2 0 R >>', '', '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>'], kids = [];
  pages.forEach(pg => { const id = o.length; kids.push(id + ' 0 R');
    const body = 'BT /F1 11 Tf 14 TL 50 790 Td ' + pg.map(l => '(' + enc(l) + ') Tj T*').join(' ') + ' ET';
    o.push(`<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 3 0 R >> >> /Contents ${id+1} 0 R >>`);
    o.push(`<< /Length ${body.length} >>\nstream\n${body}\nendstream`); });
  o[2] = `<< /Type /Pages /Kids [${kids.join(' ')}] /Count ${kids.length} >>`;
  let out = '%PDF-1.4\n'; const xs = [];
  for (let i = 1; i < o.length; i++){ xs.push(out.length); out += `${i} 0 obj\n${o[i]}\nendobj\n`; }
  const xr = out.length;
  out += `xref\n0 ${o.length}\n0000000000 65535 f \n` + xs.map(x => String(x).padStart(10,'0') + ' 00000 n \n').join('') + `trailer\n<< /Size ${o.length} /Root 1 0 R >>\nstartxref\n${xr}\n%%EOF`;
  return new Blob([Uint8Array.from(out, c => c.charCodeAt(0) & 255)], {type:'application/pdf'});
}
function reportBlob(p, a, b){
  const L = logsOf(p).filter(x => inRange(x.ts, a, b)).sort((x,y) => x.ts - y.ts), O = obsOf(p).filter(o => o.ts && inRange(o.ts, a, b)), lines = [];
  const add = (...t) => t.forEach(x => wrap(x, 88).forEach(l => lines.push(l)));
  add('VOZ PROPIA - REPORTE DE USO COMUNICATIVO', `Periodo: ${fmt(a)} al ${fmt(b)}`, '');
  add('DATOS DEL PACIENTE', `Nombre: ${p.name || '-'}`, `Edad: ${p.age ? p.age + ' años' : '-'}`, `Dependencia: ${p.dep || '-'}`, `Diagnóstico: ${p.dx ? 'Afasia de ' + p.dx : '-'}${p.sev ? ' - ' + p.sev : ''}`, '');
  add('RESUMEN DE USO', `Total de frases reproducidas: ${L.length}`, '');
  add('PICTOGRAMAS MAS USADOS', ...tally(L,'t').slice(0,5).map(([k,n]) => `- ${k}: ${n} usos`), '');
  add('CATEGORIAS CONSULTADAS', ...tally(L,'c').slice(0,5).map(([k,n]) => `- ${k}: ${n}`), '');
  add('FRASES REPRODUCIDAS', ...L.map(x => `${fmt(new Date(x.ts))} ${hhmm(x.ts)} - "${x.t}" (${x.c})`), '');
  const SH = (S.bshow[p.id] || []).filter(x => inRange(x.ts, a, b)).sort((x, y) => x.ts - y.ts);
  add('USOS DEL TABLERO (BOTON MOSTRAR)', `Total de veces: ${SH.length}`, ...SH.map(x => `${fmt(new Date(x.ts))} ${hhmm(x.ts)} - Tablero ${x.n} x ${x.n}`), '');
  add('OBSERVACIONES DEL PERIODO', ...(O.length ? O.map(o => `${o.at} - ${o.who} (${o.role}): ${o.txt}`) : ['Sin observaciones en el periodo.']));
  return makePDF(lines);
}

V.pacientes = () => `${appBar('pac')}
<main class="wrap">
  <div style="margin-top:24px">${crumb([['Inicio','#/pro/inicio'],['Mis Pacientes']])}</div>
  <div class="ph phead"><div><h1 class="h1">Mis Pacientes</h1><p class="muted" style="font-size:15px;margin-top:6px">Consulta y acompaña la evolución de tus pacientes.</p></div>
    <div style="display:flex;gap:16px">
      <label class="search">${ic('search')}<input id="q" placeholder="Buscar por nombre"></label>
      <label class="state"><span class="dot"></span><select id="st"><option>Estado: Activos</option><option>Estado: Todos</option></select></label>
    </div></div>
  <div class="grid3" id="plist"></div>
  <div class="card wide"><span class="ic">${ic('plus','width:30px;height:30px')}</span>
    <div><b>Agregar paciente</b><p>Registra a un nuevo paciente y configura su tablero de comunicación.</p></div>
    <a class="btn btn-green" href="#/pro/nuevo">Agregar ${ic('arrowR','width:18px;height:18px')}</a></div>
  <div class="listfoot"><span id="pcount"></span><span>Ordenados alfabéticamente · A–Z</span></div>
</main>`;

const pcardHTML = p => `
    <article class="card pc"><div class="top">${photo(p.photo,72,p.name)}<div><b>${esc(p.name)}</b><small>${p.age ? p.age + ' años' : 'Sin edad'}</small></div></div>
      <div class="dep">Dependencia<b>${p.dep || 'Sin definir'}</b></div>
      ${p.dx ? `<span class="pill blue">Afasia de ${p.dx}</span>` : ''}
      <a class="btn btn-blue" href="#/pro/p/${p.id}/datos">Ver ficha ${ic('arrowR','width:18px;height:18px')}</a></article>`;

function renderPList(){
  const q = (document.getElementById('q')?.value || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
  const list = [...S.patients].sort((a,b) => a.name.localeCompare(b.name,'es'))
    .filter(p => p.name.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').includes(q));
  document.getElementById('plist').innerHTML = list.length ? list.map(pcardHTML).join('')
    : `<div class="card empty-l" style="grid-column:1/-1">${q ? 'No encontramos pacientes con ese nombre.' : 'Aún no tienes pacientes registrados.'}</div>`;
  document.getElementById('pcount').textContent = `${list.length} paciente${list.length===1?'':'s'} activo${list.length===1?'':'s'}`;
}

function bindPacientes(){
  if (document.getElementById('plist')){ renderPList(); document.getElementById('q').oninput = renderPList; }
}

V.inicioPro = () => {
  const u = S.user || {}, list = S.patients.slice(0, 2);
  return `${appBar('inicio')}
<main class="wrap">
  <div style="margin-top:24px">${crumb([['Inicio']])}</div>
  <h1 class="h1" style="margin-top:12px">Hola${u.name ? ', ' + esc(u.name) : ''}</h1>
  <p class="sub" style="margin-top:8px">¿Alguna novedad con los pacientes atendidos?<br>¿Qué acciones realizarás hoy día?</p>
  <section class="ihome" aria-labelledby="ih-pac">
    <h2 id="ih-pac">Mis Pacientes</h2>
    ${list.length ? `<div class="grid3">${list.map(pcardHTML).join('')}
      <a class="go" href="#/pro/pacientes" title="Ver todos mis pacientes" aria-label="Ver todos mis pacientes">${ic('arrowR', 'width:26px;height:26px')}</a></div>`
    : `<div class="card wide" style="margin-top:0"><span class="ic">${ic('plus','width:30px;height:30px')}</span>
        <div><b>Aún no tienes pacientes registrados</b><p>Registra a tu primer paciente y configura su tablero de comunicación.</p></div>
        <a class="btn btn-green" href="#/pro/nuevo">Agregar ${ic('arrowR','width:18px;height:18px')}</a></div>`}
  </section>
  <section class="ihome" aria-labelledby="ih-perf">
    <h2 id="ih-perf">Mi Perfil</h2>
    <div class="grid3"><article class="card pc"><div class="top">${photo(null, 72, u.name || 'Perfil')}<div><b>${esc(u.name || 'Mi perfil')}</b><small>${esc(u.email || 'Sin correo registrado')}</small></div></div>
      <div style="margin:18px 0 0"><span class="pill blue">Enfermero / Terapeuta</span></div>
      <a class="btn btn-blue" href="#/perfil">Ver perfil ${ic('arrowR','width:18px;height:18px')}</a></article></div>
  </section>
</main>`;
};

V.nuevo = () => `${appBar('pac')}
<main class="wrap">
  <div class="toprow"><div class="crumb2"><a href="#/pro/pacientes">Mis Pacientes</a><span class="sep">&gt;</span><span>Agregar Paciente</span></div>
    <a class="btn btn-gray" href="#/pro/pacientes" style="width:272px">Volver a Mis Pacientes</a></div>
  <div class="addp">
    <div><h1>Agregar Paciente</h1>
      <label class="card drop" id="drop"><input type="file" accept="image/png,image/jpeg" id="fphoto" hidden><span class="cam">${ic('camera')}</span></label>
      <p class="sub" style="font-size:15px;margin:24px 0 32px">Agrega una foto para identificar al paciente.<br>Formato JPG o PNG. Tamaño máximo: 5 MB.</p>
      <button class="btn btn-out" style="width:100%" onclick="document.getElementById('fphoto').click()">Subir foto</button></div>
    <form class="card formcard" id="fNew" novalidate><h2>Datos del paciente</h2>
      <div class="fg" style="background:var(--g50);padding:14px 16px;border-radius:10px;border:1px dashed var(--g300);margin-bottom:20px">
        <label class="lbl" for="npid" style="display:flex;align-items:center;gap:6px">${ic('link','width:16px;height:16px;color:var(--blue)')} Vincular con ID existente <span class="muted" style="font-size:13px;font-weight:400">(opcional)</span></label>
        <input class="field" id="npid" placeholder="Pega aquí el ID generado por el cuidador" autocomplete="off" style="height:48px">
        <p class="muted" style="font-size:13px;margin-top:8px" id="npidHint">Si pegas un ID válido, podrás crear el perfil sin rellenar los demás datos.</p>
      </div>
      <div class="fg"><label class="lbl" for="nn">Nombre completo</label><input class="field" id="nn" placeholder="Nombre y apellidos" required></div>
      <div class="fg"><label class="lbl" for="na">Edad</label><input class="field" id="na" type="number" min="1" max="120" placeholder="Edad en años" required></div>
      <div class="fg"><label class="lbl" for="nd">Grado de dependencia</label><select class="field" id="nd"><option value="" disabled selected>Selecciona</option><option>Leve</option><option>Moderado</option><option>Alto</option></select></div>
      <button class="btn btn-green" style="width:100%;margin-top:30px">Guardar Paciente</button>
    </form>
  </div>
</main>`;

function bindNuevo(){
  const $ = s => document.querySelector(s);
  if ($('#fNew')){
    let ph = null;
    $('#fphoto').onchange = e => { const f = e.target.files[0]; if (!f) return; if (f.size > 5e6) return toast('La foto supera los 5 MB');
      const r = new FileReader(); r.onload = () => { ph = r.result; $('#drop .cam')?.remove(); ($('#drop img') || $('#drop').appendChild(document.createElement('img'))).src = ph; }; r.readAsDataURL(f); };
    $('#npid').oninput = () => {
      const src = findLinkedSource($('#npid').value);
      $('#npid').style.borderColor = '';
      if (src) {
        $('#nn').style.borderColor = '';
        $('#na').style.borderColor = '';
        $('#nd').style.borderColor = '';
        $('#npidHint').textContent = src.data
          ? `Perfil encontrado (${src.data.name || src.id}). Puedes guardar directamente.`
          : `ID "${src.id}" listo para vincular. Puedes guardar sin rellenar los demás campos.`;
      } else {
        $('#npidHint').textContent = 'Si pegas un ID válido, podrás crear el perfil sin rellenar los demás datos.';
      }
    };
    $('#fNew').onsubmit = e => { e.preventDefault();
      const rawLink = $('#npid').value.trim();
      const n = $('#nn').value.trim(), a = +$('#na').value;
      const dep = {Leve:'Leve', Moderado:'Moderada', Alto:'Alta'}[$('#nd').value] || '';

      if (rawLink) {
        const src = findLinkedSource(rawLink);
        if (!src) {
          $('#npid').style.borderColor = 'var(--red)';
          toast('El ID ingresado no es válido');
          return;
        }
        const existing = S.patients.find(x => x.id.toLowerCase() === src.id.toLowerCase());
        if (existing) {
          if (n) existing.name = n;
          if (a > 0) existing.age = a;
          if (dep) existing.dep = dep;
          if (ph) existing.photo = ph;
          saveData();
          toast('Paciente vinculado con éxito');
          location.hash = `#/pro/p/${existing.id}/datos`;
          return;
        }
        const base = src.data || {};
        const id = src.id;
        S.patients.push({
          id,
          name: n || base.name || 'Paciente vinculado',
          age: a > 0 ? a : (base.age || ''),
          dep: dep || base.dep || '',
          dx: base.dx || '',
          sev: base.sev || '',
          photo: ph || base.photo || null
        });
        saveData();
        toast('Paciente vinculado y guardado');
        location.hash = `#/pro/p/${id}/datos`;
        return;
      }

      $('#nn').style.borderColor = n ? '' : 'var(--red)';
      $('#na').style.borderColor = a > 0 ? '' : 'var(--red)';
      $('#nd').style.borderColor = dep ? '' : 'var(--red)';
      if (!n || !(a > 0) || !dep) return;
      const id = genId();
      S.patients.push({id, name:n, age:a, dep, dx:'', sev:'', photo:ph});
      saveData();
      toast('Paciente guardado');
      location.hash = `#/pro/p/${id}/datos`;
    };
  }
}

function seguiTabs(p, on){
  return `<div class="subtabs">${[['uso','Uso del tablero'],['obs','Observaciones']].map(([k,l]) =>
    `<a href="#/pro/p/${p.id}/seguimiento/${k}" class="${k===on?'on':''}">${l}</a>`).join('')}</div>`;
}

V.seguimiento = (p, sub='uso') => {
  if (sub === 'obs') return V.obsPro(p);
  const prev = S.range === 'prev', [a,b] = range7(prev ? 7 : 0), u = usage(p, a, b), sh = (S.bshow[p.id] || []).filter(x => inRange(x.ts, a, b)).sort((x, y) => y.ts - x.ts), empty = !u.L.length && !sh.length, max = Math.max(4, ...u.vals);
  const r0 = range7(0), rf = S.rep?.f || ymd(r0[0]), rt = S.rep?.t || ymd(r0[1]), A = new Date(rf + 'T00:00'), B = new Date(rt + 'T00:00');
  const rn = isNaN(A) || isNaN(B) || A > B ? 0 : logsOf(p).filter(x => inRange(x.ts, A, B)).length + (S.bshow[p.id] || []).filter(x => inRange(x.ts, A, B)).length;
  const shCard = empty ? '' : `<div class="card chartc" id="usosTablero"><div class="t"><h3>Usos del tablero a pantalla completa</h3><b style="color:var(--green);font-weight:600">${sh.length} ${sh.length === 1 ? 'vez' : 'veces'}</b></div>
    ${sh.length ? `<div class="uselist">${sh.map(x => `<div class="row"><span class="ico">${ic('grid')}</span><span><b>Tablero ${x.n} × ${x.n} mostrado</b></span><small>${fmt(new Date(x.ts))} · ${hhmm(x.ts)}</small></div>`).join('')}</div>`
    : '<p class="muted" style="margin-top:12px">Aún no se ha pulsado Mostrar en este periodo.</p>'}</div>`;
  return `${appBar('pac')}
<main class="wrap nar">${ficha(p,'seguimiento','Evolución y uso del tablero de comunicación')}
  ${seguiTabs(p,'uso')}
  <div class="seghead"><div><h2>Seguimiento comunicativo</h2><p class="muted" style="margin-top:6px">Resumen de uso del tablero de comunicación</p></div>
    <select class="range" id="range"><option value="cur" ${!prev?'selected':''}>${fmtR(...range7(0))} &nbsp;·&nbsp; 7 días</option><option value="prev" ${prev?'selected':''}>${fmtR(...range7(7))} &nbsp;·&nbsp; 7 días</option></select></div>
  <div class="offline ${navigator.onLine?'hidden':''}" id="offline">${ic('wifiOff','color:#b45309')}<div><b>Sin conexión · Mostrando los últimos datos guardados</b></div></div>
  ${empty ? `<div class="card emptybox"><div class="ico">${ic('chart')}</div><h3>Aún no hay registros de uso en este periodo</h3><p>Los registros aparecerán aquí cuando el paciente utilice su tablero.</p></div>` : !u.L.length ? '' : `
  <div class="card chartc"><div class="t"><h3>Uso del tablero · 7 días</h3><b style="color:var(--green);font-weight:600">${u.L.length} selecciones</b></div>
    <div class="chart">${[max, Math.round(max/2), 0].map(v => `<div class="gl" style="top:${(1-v/max)*100}%"><span>${v}</span></div>`).join('')}
      <div class="bars">${u.vals.map((v,i) => `<div class="bar ${i===6&&!prev?'today':''}" style="height:${v/max*100}%"><b>${v}</b></div>`).join('')}</div></div>
    <div class="xlab">${u.days.map(d => `<span>${DIAS[d.getDay()]} ${d.getDate()}</span>`).join('')}</div></div>
  <div class="duo">
    <div class="card"><h3>Pictogramas más usados</h3><div class="pics">${u.pics.map(([l,n]) => `<div class="pic"><div>${ic('grid')}${esc(l)}</div>${n} usos</div>`).join('')}</div></div>
    <div class="card"><h3>Categorías consultadas</h3>${u.cats.map(([l,n]) => `<div class="cbar"><div class="r"><span>${esc(l)}</span><b>${n}</b></div><div class="tr"><i style="width:${n/u.L.length*100}%;background:var(--blue)"></i></div></div>`).join('')}</div>
  </div>`}
  ${shCard}
  <div class="card repbox"><h3>Descargar reporte</h3><p class="muted" style="font-size:14px;margin:4px 0 16px">Elige un rango de fechas para generar el reporte en PDF.</p>
    <div class="vrow" style="align-items:center"><input class="field" type="date" id="rf" value="${rf}" style="max-width:200px"><span class="muted">a</span><input class="field" type="date" id="rt" value="${rt}" style="max-width:200px">
      <button class="btn btn-blue" id="dlRep" ${rn?'':'disabled'} style="max-width:240px">${ic('save','width:18px;height:18px')} Descargar reporte</button></div>
    <p class="hint" style="margin-top:12px">${rn ? rn + ' registro' + (rn===1?'':'s') + ' en el rango seleccionado' : 'No hay registros de uso en el rango seleccionado'}</p></div>
</main>`; };

V.obsPro = (p) => { const list = obsOf(p); return `${appBar('pac')}
<main class="wrap nar">${ficha(p,'seguimiento','Recomendaciones y observaciones del equipo de salud')}
  ${seguiTabs(p,'obs')}
  <h2 style="font-size:28px">Registro de observaciones</h2><p class="sub" style="color:var(--g500);margin:6px 0 28px">Comparte recomendaciones para acompañar la comunicación del paciente.</p>
  <div class="obsg">
    <form class="card obsform" id="fObs"><h3>Nueva observación</h3>
      <label class="lbl" for="obsT">Recomendaciones</label>
      <textarea class="field" id="obsT" maxlength="1000" placeholder="Ej.: Reforzar el uso del tablero durante las comidas."></textarea>
      <p class="hint" id="obsHint">Escribe tus recomendaciones para continuar</p>
      <button class="btn btn-green" id="obsSave" disabled>Guardar</button></form>
    <div class="obslist"><div class="t"><h3>Observaciones registradas</h3><span class="muted" style="font-size:14px">${list.length} observaciones</span></div>
      ${list.map((o,i) => `<article class="card obs ${o.isNew&&i===0?'new':''}"><div class="h"><div><b>${esc(o.who)}</b><small>${esc(o.role)}</small></div><small>${o.at}</small></div><p>${esc(o.txt)}</p></article>`).join('')}</div>
  </div>
</main>`; };

function bindSeguimiento(){
  const $ = s => document.querySelector(s);
  if ($('#range')) $('#range').onchange = e => { S.range = e.target.value; render(true); };
  if ($('#fObs')){
    const p = curP(), t = $('#obsT');
    t.oninput = () => { const v = t.value.trim(); $('#obsSave').disabled = !v; $('#obsHint').textContent = v ? `${t.value.length} / 1000 caracteres · Se compartirá con el cuidador al guardar.` : 'Escribe tus recomendaciones para continuar'; };
    $('#fObs').onsubmit = e => { e.preventDefault(); const v = t.value.trim(); if (!v) return;
      const now = new Date(), u = S.user || {};
      obsOf(p).forEach(o => o.isNew = false);
      obsOf(p).unshift({who:u.name || 'Usuario', role:'Enfermero / Terapeuta', av:null, at:`${fmt(now)} · ${hhmm(now.getTime())}`, ts:now.getTime(), txt:v, isNew:true});
      render(true); toast('Observación guardada'); };
  }
  if ($('#rf')){
    const p = curP();
    $('#rf').onchange = $('#rt').onchange = () => { S.rep = {f:$('#rf').value, t:$('#rt').value}; render(true); };
    $('#dlRep').onclick = () => { const a = document.createElement('a'); a.href = URL.createObjectURL(reportBlob(p, new Date($('#rf').value + 'T00:00'), new Date($('#rt').value + 'T00:00')));
      a.download = 'reporte-uso-comunicativo.pdf'; document.body.appendChild(a); a.click(); a.remove(); toast('Reporte descargado'); };
  }
}

V.companero = () => { const p = S.companion, isNew = !p.id; return `${appBar('comp')}
<main class="wrap">
  <div class="topback" style="margin-top:20px">${crumb([['Inicio','#/cui/inicio'],['Mi compañero']])}<a class="btn btn-gray" href="#/cui/datos" style="width:272px">Ver ficha completa</a></div>
  <div style="padding:0 80px"><h1 class="h1" style="margin-top:28px">Mi compañero</h1>
    <p class="sub" style="margin:12px 0 28px">Consulta y actualiza los datos de la persona a la que acompañas.<br>Mantén su información al día para adaptar los tableros a sus necesidades.</p>
    <form class="card" id="fComp" novalidate style="display:grid;grid-template-columns:288px 1fr;gap:88px;padding:48px 48px 40px 56px">
      <label style="cursor:pointer;align-self:start;margin-top:32px" title="Cambiar foto"><input type="file" accept="image/*" id="cphoto" hidden>${photo(p.photo,240,p.name)}</label>
      <div>
        ${isNew ? `<div class="fg" style="background:var(--g50);padding:14px 16px;border-radius:10px;border:1px dashed var(--g300);margin-bottom:24px">
          <label class="lbl" for="cpid" style="display:flex;align-items:center;gap:6px">${ic('link','width:16px;height:16px;color:var(--blue)')} Vincular con ID existente <span class="muted" style="font-size:13px;font-weight:400">(opcional)</span></label>
          <input class="field" id="cpid" placeholder="Pega aquí el ID generado por el profesional" autocomplete="off" style="height:48px">
          <p class="muted" style="font-size:13px;margin-top:8px" id="cpidHint">Si pegas un ID válido, podrás crear el perfil sin rellenar los demás datos.</p>
        </div>` : ''}
        <div class="fg" style="margin-bottom:32px"><label class="lbl" for="cn">Nombre completo</label><input class="field" id="cn" value="${esc(p.name)}"></div>
        <div class="fg" style="margin-bottom:32px"><label class="lbl" for="ca">Edad</label><input class="field" id="ca" type="number" min="1" max="120" value="${p.age}"></div>
        <div class="fg"><label class="lbl" for="cdp">Grado de dependencia</label><select class="field" id="cdp"><option value="" disabled ${p.dep?'':'selected'}>Selecciona</option>${['Leve','Moderada','Alta'].map(d=>`<option ${d===p.dep?'selected':''}>${d}</option>`).join('')}</select></div>
        <div style="display:flex;justify-content:flex-end;margin-top:24px"><button class="btn btn-green" style="width:176px">Guardar</button></div></div>
    </form>
    <div class="grid2" style="margin-top:24px">
      <a class="card wide" style="margin:0;padding:24px" href="#/cui/seguimiento"><span class="ic">${ic('clip','width:28px;height:28px')}</span><div><b style="font-size:18px">Seguimiento</b><p>Observaciones del equipo</p></div></a>
      <a class="card wide" style="margin:0;padding:24px" href="#/cui/datos"><span class="ic" style="background:#fffbeb;color:#d97706">${ic('users','width:28px;height:28px')}</span><div><b style="font-size:18px">Datos de contacto</b><p>Teléfonos y familiar de emergencia</p></div></a>
    </div>
  </div>
</main>`; };

function bindCompanero(){
  const $ = s => document.querySelector(s);
  if ($('#fComp')){
    const p = S.companion;
    $('#cphoto').onchange = e => { const f = e.target.files[0]; if (!f) return; const r = new FileReader(); r.onload = () => { p.photo = r.result; render(true); }; r.readAsDataURL(f); };
    if ($('#cpid')) {
      $('#cpid').oninput = () => {
        const src = findLinkedSource($('#cpid').value);
        $('#cpid').style.borderColor = '';
        if (src) {
          $('#cn').style.borderColor = '';
          $('#ca').style.borderColor = '';
          $('#cdp').style.borderColor = '';
          $('#cpidHint').textContent = src.data
            ? `Perfil encontrado (${src.data.name || src.id}). Puedes guardar directamente.`
            : `ID "${src.id}" listo para vincular. Puedes guardar sin rellenar los demás campos.`;
        } else {
          $('#cpidHint').textContent = 'Si pegas un ID válido, podrás crear el perfil sin rellenar los demás datos.';
        }
      };
    }
    $('#fComp').onsubmit = e => { e.preventDefault();
      const rawLink = $('#cpid')?.value.trim() || '';
      const n = $('#cn').value.trim(), a = +$('#ca').value, dep = $('#cdp').value;

      if (!p.id && rawLink) {
        const src = findLinkedSource(rawLink);
        if (!src) {
          $('#cpid').style.borderColor = 'var(--red)';
          toast('El ID ingresado no es válido');
          return;
        }
        const base = src.data || {};
        p.id = src.id;
        p.name = n || base.name || 'Compañero vinculado';
        p.age = a > 0 ? a : (base.age || '');
        p.dep = dep || base.dep || '';
        p.dx = base.dx || p.dx || '';
        p.sev = base.sev || p.sev || '';
        p.photo = p.photo || base.photo || null;
        saveData();
        toast('Compañero vinculado con éxito');
        render(true);
        return;
      }

      if (!p.id) {
        $('#cn').style.borderColor = n ? '' : 'var(--red)';
        $('#ca').style.borderColor = a > 0 ? '' : 'var(--red)';
        $('#cdp').style.borderColor = dep ? '' : 'var(--red)';
        if (!n || !(a > 0) || !dep) return;
        p.id = genId();
      }

      p.name = n || p.name;
      p.age = a > 0 ? a : p.age;
      p.dep = dep || p.dep;
      saveData();
      toast('Datos guardados');
      render(true);
    };
  }
}

V.seguiCui = () => { const p = S.companion, list = obsOf(p); const nw = list.some(o=>o.isNew); return `${appBar('comp')}
<main class="wrap nar">
  ${nw ? `<div class="notice"><span style="font-size:16px">●</span><b>Nueva observación</b><span>${esc(list[0].who)} añadió una nota sobre ${first(p)}.</span><a href="#obs0">Ver observación &nbsp;↓</a></div>` : ''}
  <div style="margin-top:22px">${ficha(p,'seguimiento','Seguimiento y observaciones del equipo profesional')}</div>
  <div class="og">
    <div><div style="display:flex;justify-content:space-between;align-items:flex-start;margin-bottom:24px"><div><h2 style="font-size:26px">Observaciones</h2><p class="sub" style="font-size:14px;margin-top:6px">${list.length} observaciones · Más recientes primero</p></div>
      <span class="pill" style="background:var(--g200);color:var(--g700);height:30px">Solo lectura</span></div>
      ${list.map((o,i) => `<article class="card ocard" id="obs${i}"><div class="h">${photo(o.av,48,o.who)}<div><b>${esc(o.who)}</b><small>${esc(o.role)}</small></div>${o.isNew?'<span class="pill blue" style="margin-left:auto;height:26px">Nueva</span>':''}<span class="dt" style="${o.isNew?'margin-left:20px':''}">${o.at}</span></div><p>${esc(o.txt)}</p></article>`).join('')}</div>
    <aside class="card team"><h3>Equipo profesional</h3><p class="sub" style="font-size:14px;margin-top:6px">Acompañamos el cuidado de ${first(p)}.</p>
      <p class="sub" style="font-size:14px;border-top:1px solid var(--g200);margin-top:18px;padding-top:16px">Aún no hay profesionales asignados.</p>
      <div class="acc">Las observaciones las registra el equipo profesional.<br>Como cuidador, puedes consultarlas aquí.</div></aside>
  </div>
</main>`; };

V.inicioCui = () => { const p = S.companion; return `${appBar('inicio')}
<main class="wrap"><h1 class="h1" style="margin:40px 0 8px">Hola${S.user?.name ? ', '+esc(first(S.user)) : ''}</h1><p class="sub">Esto es lo más reciente de ${first(p)}.</p>
  <div class="card" style="display:flex;align-items:center;gap:24px;padding:28px;margin-top:28px">${photo(p.photo,80,p.name)}<div><b style="font-size:22px">${esc(p.name) || 'Aún sin registrar'}</b><p class="muted" style="margin-top:4px">${[p.age ? p.age+' años' : '', p.dep ? 'Dependencia '+p.dep.toLowerCase() : '', p.dx ? 'Afasia de '+p.dx : ''].filter(Boolean).join(' · ')}</p></div>
    <a class="btn btn-blue" href="#/cui/companero" style="margin-left:auto">Ver mi compañero ${ic('arrowR','width:18px;height:18px')}</a></div>
  <div class="duo"><div class="card"><h3>Frases de hoy</h3>${phrasesOf(p).filter(x => sameDay(new Date(x.ts), new Date())).map(x=>`<p style="margin:10px 0">“${esc(x.t)}” <span class="muted" style="font-size:13px">· ${x.h}</span></p>`).join('')}</div>
    <a class="card" href="#/cui/seguimiento"><h3>Última observación</h3>${obsOf(p)[0] ? `<p style="line-height:1.55;color:var(--g700)">${esc(obsOf(p)[0].txt)}</p><p class="muted" style="font-size:13px;margin-top:10px">${esc(obsOf(p)[0].who)} · ${obsOf(p)[0].at}</p>` : '<p class="muted">Aún no hay observaciones.</p>'}</a></div>
</main>`; };

/* ================= Arranque según rol del HTML ================= */
const patientView = (m, fn) => S.patients.some(x => x.id === m[1]) ? fn(findP(m[1])) : V.pacientes();
const pageRole = document.body.dataset.role;

if (pageRole === 'pro') {
  startApp({
    role: 'pro', def: '#/pro/inicio',
    routes: [
      [/^#\/pro\/inicio$/, () => V.inicioPro(), 'Inicio'],
      [/^#\/pro\/pacientes$/, () => V.pacientes(), 'Mis Pacientes'],
      [/^#\/pro\/nuevo$/, () => V.nuevo(), 'Agregar paciente'],
      [/^#\/pro\/p\/(\w+)\/(datos|tablero|vocabulario)$/, m => patientView(m, p => V[m[2]](p)), 'Ficha del paciente'],
      [/^#\/pro\/p\/(\w+)\/seguimiento(?:\/(uso|obs))?$/, m => patientView(m, p => V.seguimiento(p, m[2] || 'uso')), 'Seguimiento'],
      [/^#\/perfil$/, () => V.perfil(), 'Perfil'],
    ],
    bind: () => [bindPacientes, bindNuevo, bindDatos, bindTablero, bindVocabulario, bindSeguimiento, bindPerfil].forEach(f => f())
  });
} else if (pageRole === 'cui') {
  startApp({
    role: 'cui', def: '#/cui/inicio',
    routes: [
      [/^#\/cui\/inicio$/, () => V.inicioCui(), 'Inicio'],
      [/^#\/cui\/companero$/, () => V.companero(), 'Mi compañero'],
      [/^#\/cui\/(datos|tablero|vocabulario)$/, m => V[m[1]](S.companion), 'Mi compañero'],
      [/^#\/cui\/seguimiento$/, () => V.seguiCui(), 'Seguimiento'],
      [/^#\/perfil$/, () => V.perfil(), 'Perfil'],
    ],
    bind: () => [bindCompanero, bindDatos, bindTablero, bindVocabulario, bindPerfil].forEach(f => f())
  });
}

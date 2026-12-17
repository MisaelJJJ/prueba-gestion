/* =========================================================
   MODO ONLINE (Supabase)
   - Cada usuario ingresa con su email y contraseña.
   - Todos los datos se guardan en la nube y se ven al instante
     en todas las computadoras (tiempo real).
   - Cada acción queda en el registro de Actividad (solo admin).
   Si js/config.js no tiene url/anonKey, la app funciona en modo local.
   ========================================================= */
const NUBE = { activa: false, client: null, user: null, perfil: null, perfiles: [], snapshot: new Map(), timer: null, guardando: false, otraVez: false, estado: 'ok', actPend: [] };
const NUBE_COLECCIONES = ['clientes', 'productos', 'ventas', 'caja', 'compras', 'stock', 'presupuestos', 'cierres'];
const CONFIG_BASE = { ...CONFIG };

function nubeConfigurada() { return typeof SUPABASE_CONFIG !== 'undefined' && !!SUPABASE_CONFIG.url && !!SUPABASE_CONFIG.anonKey; }
const localISO = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1, 2)}-${pad(d.getDate(), 2)}T${pad(d.getHours(), 2)}:${pad(d.getMinutes(), 2)}:${pad(d.getSeconds(), 2)}`;

/* ---------------- Pantallas de ingreso ---------------- */
const OJO_SVG = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>';
const OJO_TACHADO_SVG = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17.9 17.9A10.1 10.1 0 0112 20c-7 0-11-8-11-8a18.5 18.5 0 015.1-5.9M9.9 4.2A9.1 9.1 0 0112 4c7 0 11 8 11 8a18.5 18.5 0 01-2.2 3.2M14.1 14.1a3 3 0 11-4.2-4.2"/><path d="M1 1l22 22"/></svg>';
function activarOjos(root) {
  $$('[data-ojo]', root).forEach((b) => b.onclick = () => {
    const inp = $('#' + b.dataset.ojo, root); const ver = inp.type === 'password';
    inp.type = ver ? 'text' : 'password';
    b.innerHTML = ver ? OJO_TACHADO_SVG : OJO_SVG;
    b.title = ver ? 'Ocultar contraseña' : 'Mostrar contraseña'; b.setAttribute('aria-label', b.title);
    inp.focus(); const n = inp.value.length; try { inp.setSelectionRange(n, n); } catch (e) {}
  });
}
function nubePantalla(html) {
  const el = $('#login'); el.classList.remove('hidden');
  el.innerHTML = `<div class="login-box">
    <img class="logo" src="${esc(logoURL())}" alt="Logo">
    <div class="login-company">${esc(CONFIG.empresa)}</div>
    <div class="login-sub">${marcaHTML()}</div>${html}</div>`;
  return el;
}
function nubeCargando(msg) { nubePantalla(`<div class="login-wait"><div class="spinner"></div>${esc(msg)}</div>`); }
function nubeOcultarPantalla() { const el = $('#login'); el.classList.add('hidden'); el.innerHTML = ''; }

function nubeMostrarLogin(modo = 'login', aviso = '') {
  const reg = modo === 'registro';
  const el = nubePantalla(`
    <form id="nbForm" class="login-pin" autocomplete="on">
      <div class="login-label" style="margin:0">${reg ? 'Crear cuenta nueva' : esc(APARIENCIA.textoIngreso)}</div>
      ${reg ? '<label class="fld">Nombre (se muestra en ventas y tickets)<input id="nbNombre" autocomplete="name" required></label>' : ''}
      <label class="fld">Email<input id="nbEmail" type="email" autocomplete="username" required></label>
      <label class="fld">Contraseña${reg ? ' (mínimo 6 caracteres)' : ''}<span class="pass-wrap"><input id="nbPass" type="password" autocomplete="${reg ? 'new-password' : 'current-password'}" required minlength="6"><button type="button" class="ojo" data-ojo="nbPass" title="Mostrar contraseña" aria-label="Mostrar contraseña">${OJO_SVG}</button></span></label>
      <button class="btn primary" type="submit">${reg ? 'Crear cuenta' : 'Ingresar'}</button>
      <div class="login-err" id="nbErr">${esc(aviso)}</div>
      <a class="login-link" id="nbToggle">${reg ? '¿Ya tenés cuenta? Ingresar' : '¿Sos nuevo? Crear cuenta'}</a>
    </form>`);
  activarOjos(el);
  $('#nbToggle', el).onclick = () => nubeMostrarLogin(reg ? 'login' : 'registro');
  $('#nbForm', el).onsubmit = async (e) => {
    e.preventDefault();
    const email = $('#nbEmail', el).value.trim(), pass = $('#nbPass', el).value;
    const btn = $('button[type=submit]', el); btn.disabled = true; $('#nbErr', el).textContent = '';
    try {
      if (reg) {
        const nombre = $('#nbNombre', el).value.trim();
        const { data, error } = await NUBE.client.auth.signUp({ email, password: pass, options: { data: { nombre } } });
        if (error) throw error;
        if (!data.session) { nubeMostrarLogin('login', 'Cuenta creada. Revisá tu email para confirmarla y después ingresá.'); return; }
        await nubeDespuesDeLogin(data.session.user);
      } else {
        const { data, error } = await NUBE.client.auth.signInWithPassword({ email, password: pass });
        if (error) throw error;
        await nubeDespuesDeLogin(data.user);
      }
    } catch (err) {
      btn.disabled = false;
      const m = String(err.message || err);
      $('#nbErr', el).textContent = /Invalid login/i.test(m) ? 'Email o contraseña incorrectos.' : /already registered/i.test(m) ? 'Ese email ya tiene una cuenta. Ingresá con tu contraseña.' : /Password should/i.test(m) ? 'La contraseña debe tener al menos 6 caracteres.' : /fetch/i.test(m) ? 'Sin conexión a internet.' : m;
    }
  };
  setTimeout(() => { const f = $(reg ? '#nbNombre' : '#nbEmail', el); if (f) f.focus(); }, 50);
}

function nubePendiente(perfil) {
  const el = nubePantalla(`
    <div class="login-wait" style="text-align:left">
      <p><b>Hola ${esc(perfil.nombre || '')}</b>, tu cuenta (${esc(perfil.email || '')}) fue creada y está <b>esperando la aprobación del administrador</b>.</p>
      <p class="muted">Avisale al administrador para que te habilite desde Usuarios. Después tocá "Volver a comprobar".</p>
    </div>
    <div style="display:flex;gap:8px;justify-content:center"><button class="btn primary" id="nbReint">Volver a comprobar</button><button class="btn" id="nbSalir">Salir</button></div>`);
  $('#nbReint', el).onclick = async () => { const { data } = await NUBE.client.auth.getUser(); if (data.user) nubeDespuesDeLogin(data.user); };
  $('#nbSalir', el).onclick = async () => { await NUBE.client.auth.signOut(); location.reload(); };
}

/* ---------------- Inicio ---------------- */
async function nubeIniciar() {
  if (!window.supabase) { nubePantalla('<div class="login-err">No se pudo cargar la conexión con el servidor. Revisá internet y recargá la página.</div>'); return; }
  NUBE.client = window.supabase.createClient(SUPABASE_CONFIG.url, SUPABASE_CONFIG.anonKey, { auth: { persistSession: true, autoRefreshToken: true } });
  nubeIndicador();
  nubeCargando('Conectando…');
  await cargarAparienciaNube(NUBE.client);
  try {
    const { data } = await NUBE.client.auth.getSession();
    if (data.session) await nubeDespuesDeLogin(data.session.user); else nubeMostrarLogin();
  } catch (e) { nubeMostrarLogin('login', 'Sin conexión con el servidor.'); }
  window.addEventListener('beforeunload', (e) => { if (NUBE.activa && NUBE.estado !== 'ok') { e.preventDefault(); e.returnValue = ''; } });
}

async function nubeDespuesDeLogin(user) {
  NUBE.user = user;
  nubeCargando('Cargando datos…');
  const { data: perfil, error } = await NUBE.client.from('perfiles').select('*').eq('id', user.id).maybeSingle();
  if (error || !perfil) { nubeMostrarLogin('login', 'Tu cuenta no tiene perfil asignado. Pedile al administrador que te habilite.'); await NUBE.client.auth.signOut(); return; }
  if (perfil.rol === 'pendiente') { nubePendiente(perfil); return; }
  NUBE.perfil = perfil;
  try { await nubeCargarTodo(); } catch (e) { nubePantalla(`<div class="login-err">No se pudieron cargar los datos: ${esc(e.message || e)}</div><button class="btn primary" onclick="location.reload()">Reintentar</button>`); return; }
  sessionUser = { id: perfil.id, nombre: perfil.nombre || perfil.email, rol: perfil.rol, usuario: perfil.email };
  CONFIG.usuario = sessionUser.nombre;
  NUBE.activa = true;
  saveDB(); // sube cualquier dato convertido al formato nuevo
  applyBranding(); applyRole();
  nubeSuscribir();
  if (perfil.rol === 'admin') nubeCargarActividad();
  logAct('Sesión', 'Ingreso', ROLES[perfil.rol] || perfil.rol);
  nubeOcultarPantalla();
  setModule(location.hash.slice(1) || 'inicio');
  nubeEstado('ok');
  toast(`Hola, ${sessionUser.nombre}`);
  const vacia = NUBE_COLECCIONES.every((c) => !db[c].length);
  if (vacia && perfil.rol === 'admin') nubeOfrecerDatosIniciales();
}

async function nubeCargarTodo() {
  const rows = [];
  for (let desde = 0; ; desde += 1000) {
    const { data, error } = await NUBE.client.from('registros').select('coleccion,id,data').order('coleccion').order('id').range(desde, desde + 999);
    if (error) throw error;
    rows.push(...data);
    if (data.length < 1000) break;
  }
  const { data: perfiles } = await NUBE.client.from('perfiles').select('*').order('creado');
  NUBE.perfiles = perfiles || [];
  db = emptyDB(); db.config = {};
  Object.keys(CONFIG_BASE).forEach((k) => { CONFIG[k] = CONFIG_BASE[k]; });
  NUBE.snapshot = new Map();
  rows.forEach((r) => {
    NUBE.snapshot.set(r.coleccion + '/' + r.id, JSON.stringify(r.data));
    if (r.coleccion === 'meta') { if (r.id === 'seq') db.seq = { ...db.seq, ...r.data }; if (r.id === 'config') db.config = r.data || {}; }
    else if (db[r.coleccion]) db[r.coleccion].push(r.data);
  });
  ensureDB();
  nubeUsuariosEnDB();
}
function nubeUsuariosEnDB() {
  db.usuarios = NUBE.perfiles.filter((p) => p.rol !== 'pendiente').map((p) => ({ id: p.id, nombre: p.nombre || p.email, rol: p.rol, usuario: p.email }));
  if (!db.usuarios.length && NUBE.perfil) db.usuarios = [{ id: NUBE.perfil.id, nombre: NUBE.perfil.nombre, rol: NUBE.perfil.rol, usuario: NUBE.perfil.email }];
}

async function nubeCargarActividad() {
  const { data, error } = await NUBE.client.from('actividad').select('*').order('ts', { ascending: false }).limit(3000);
  if (error) return;
  db.actividad = data.reverse().map((a) => ({ id: 'a' + a.id, ts: localISO(new Date(a.ts)), usuario: a.usuario, modulo: a.modulo, accion: a.accion, detalle: a.detalle }));
  if (state.mod === 'actividad') renderGrid();
}

/* ---------------- Guardado ---------------- */
function nubeEstadoActual() {
  const m = new Map();
  NUBE_COLECCIONES.forEach((c) => (db[c] || []).forEach((r) => { if (r && r.id) m.set(c + '/' + r.id, JSON.stringify(r)); }));
  m.set('meta/seq', JSON.stringify(db.seq || {}));
  m.set('meta/config', JSON.stringify(db.config || {}));
  return m;
}
function nubeProgramarGuardado() {
  nubeEstado('guardando');
  clearTimeout(NUBE.timer);
  NUBE.timer = setTimeout(nubeGuardar, 250);
}
async function nubeGuardar() {
  if (!NUBE.activa) return;
  if (NUBE.guardando) { NUBE.otraVez = true; return; }
  NUBE.guardando = true;
  let ok = true;
  try {
    const actual = nubeEstadoActual();
    const ups = [], dels = {};
    const ahora = new Date().toISOString();
    actual.forEach((json, k) => {
      if (NUBE.snapshot.get(k) !== json) { const i = k.indexOf('/'); ups.push({ coleccion: k.slice(0, i), id: k.slice(i + 1), data: JSON.parse(json), actualizado: ahora, actualizado_por: NUBE.user.id }); }
    });
    NUBE.snapshot.forEach((json, k) => { if (!actual.has(k)) { const i = k.indexOf('/'); (dels[k.slice(0, i)] = dels[k.slice(0, i)] || []).push(k.slice(i + 1)); } });
    for (let i = 0; i < ups.length; i += 400) {
      const chunk = ups.slice(i, i + 400);
      const { error } = await NUBE.client.from('registros').upsert(chunk);
      if (error) throw error;
      chunk.forEach((u) => NUBE.snapshot.set(u.coleccion + '/' + u.id, JSON.stringify(u.data)));
    }
    for (const [col, ids] of Object.entries(dels)) {
      for (let i = 0; i < ids.length; i += 150) {
        const part = ids.slice(i, i + 150);
        const { error } = await NUBE.client.from('registros').delete().eq('coleccion', col).in('id', part);
        if (error) throw error;
        part.forEach((id) => NUBE.snapshot.delete(col + '/' + id));
      }
    }
    if (NUBE.actPend.length) { const p = NUBE.actPend.splice(0); const { error } = await NUBE.client.from('actividad').insert(p); if (error) NUBE.actPend.unshift(...p); }
  } catch (e) {
    ok = false;
    console.error('Error al guardar en la nube', e);
    nubeEstado('error', e.message || String(e));
    setTimeout(() => { if (NUBE.estado === 'error') nubeGuardar(); }, 5000);
  } finally {
    NUBE.guardando = false;
    if (NUBE.otraVez) { NUBE.otraVez = false; nubeGuardar(); }
    else if (ok) nubeEstado('ok');
  }
}
async function nubeSiguienteNumero(nombre, minimo) {
  const { data, error } = await NUBE.client.rpc('siguiente_numero', { p_nombre: nombre, p_minimo: minimo });
  if (error) throw error;
  return Number(data);
}
function nubeRegistrarActividad(a) {
  const row = { ts: new Date().toISOString(), usuario: a.usuario, modulo: a.modulo, accion: a.accion, detalle: a.detalle };
  NUBE.client.from('actividad').insert(row).then(({ error }) => { if (error) { NUBE.actPend.push(row); nubeEstado('error', 'Actividad pendiente'); setTimeout(nubeGuardar, 5000); } });
}

/* ---------------- Tiempo real ---------------- */
let nubeRenderTimer;
function nubeRefrescar() {
  clearTimeout(nubeRenderTimer);
  nubeRenderTimer = setTimeout(() => {
    if (!sessionUser) return;
    if (state.mod === 'inicio') renderHome(); else renderGrid();
    renderNotifications();
  }, 350);
}
function nubeSuscribir() {
  NUBE.client.channel('cambios')
    .on('postgres_changes', { event: '*', schema: 'public', table: 'registros' }, (p) => nubeCambioRemoto(p))
    .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'actividad' }, (p) => {
      const a = p.new; if (!a || a.usuario_id === NUBE.user.id || !isAdmin()) return;
      db.actividad.push({ id: 'a' + a.id, ts: localISO(new Date(a.ts)), usuario: a.usuario, modulo: a.modulo, accion: a.accion, detalle: a.detalle });
      if (state.mod === 'actividad') nubeRefrescar();
    })
    .subscribe((status) => { if (status === 'CHANNEL_ERROR' || status === 'TIMED_OUT') nubeEstado('error', 'Tiempo real desconectado'); });
}
function nubeCambioRemoto(p) {
  if (p.eventType === 'DELETE') {
    const o = p.old || {}; const k = o.coleccion + '/' + o.id;
    if (!NUBE.snapshot.has(k)) return;
    NUBE.snapshot.delete(k);
    const arr = db[o.coleccion]; if (Array.isArray(arr)) { const i = arr.findIndex((x) => x.id === o.id); if (i >= 0) arr.splice(i, 1); }
    nubeRefrescar(); return;
  }
  const r = p.new; if (!r || !r.coleccion) return;
  const k = r.coleccion + '/' + r.id; const json = JSON.stringify(r.data);
  if (NUBE.snapshot.get(k) === json) return; // es un cambio propio
  NUBE.snapshot.set(k, json);
  if (r.coleccion === 'meta') {
    if (r.id === 'seq') Object.keys(r.data || {}).forEach((x) => { db.seq[x] = Math.max(db.seq[x] || 0, r.data[x] || 0); });
    if (r.id === 'config') { db.config = r.data || {}; Object.assign(CONFIG, db.config); CONFIG.usuario = sessionUser ? sessionUser.nombre : CONFIG.usuario; applyBranding(); applyRole(); }
  } else if (Array.isArray(db[r.coleccion])) {
    const arr = db[r.coleccion]; const ex = arr.find((x) => x.id === r.id);
    if (ex) { Object.keys(ex).forEach((x) => { if (!(x in r.data)) delete ex[x]; }); Object.assign(ex, r.data); } else arr.push(r.data);
  }
  if (r.coleccion === 'caja' && ('tarjetas' in (r.data || {}) || 'retenc' in (r.data || {}))) { migrarCaja(); saveDB(); }
  nubeRefrescar();
}

/* ---------------- Indicador de guardado ---------------- */
function nubeIndicador() {
  if ($('#nubeEstado')) return;
  const el = document.createElement('div'); el.id = 'nubeEstado'; el.className = 'nube-estado';
  $('.header-right').insertBefore(el, $('#bellBtn'));
  el.onclick = () => { if (NUBE.estado === 'error') nubeGuardar(); };
}
function nubeEstado(est, msg = '') {
  NUBE.estado = est;
  const el = $('#nubeEstado'); if (!el) return;
  el.className = 'nube-estado ' + est;
  el.textContent = est === 'ok' ? '● Guardado en la nube' : est === 'guardando' ? '● Guardando…' : '● Sin conexión (reintentando)';
  el.title = est === 'error' ? `No se pudo guardar: ${msg}. Se reintenta solo; tocá para reintentar ahora.` : 'Los cambios se guardan automáticamente';
}

/* ---------------- Salir ---------------- */
async function nubeLogout() {
  logAct('Sesión', 'Salida');
  nubeCargando('Guardando y cerrando sesión…');
  clearTimeout(NUBE.timer);
  await nubeGuardar();
  await new Promise((r) => setTimeout(r, 400));
  NUBE.activa = false;
  await NUBE.client.auth.signOut();
  location.hash = ''; location.reload();
}

/* ---------------- Usuarios (admin) ---------------- */
async function nubeUsuarios() {
  const { data, error } = await NUBE.client.from('perfiles').select('*').order('creado');
  if (error) { toast('No se pudieron cargar los usuarios.'); return; }
  NUBE.perfiles = data; nubeUsuariosEnDB();
  const rolTxt = { admin: 'Administrativo', vendedor: 'Vendedor / Cajero', pendiente: 'Pendiente de aprobación' };
  const { ov, close } = openModal({ title: 'Usuarios', cls: 'wide', body: `
    <p style="margin-top:0"><b>Para sumar un cajero o vendedor:</b> pasale el enlace de la app, que toque <i>"¿Sos nuevo? Crear cuenta"</i> y se registre con su email. Su cuenta aparece acá como <b>Pendiente</b>: elegile el rol y guardá.</p>
    <div class="items-wrap" style="height:auto;max-height:360px"><table class="grid"><thead><tr><th>Nombre</th><th>Email</th><th>Rol</th><th>Alta</th><th></th></tr></thead><tbody>
    ${data.map((p) => `<tr><td><input class="usr-in" data-n="${p.id}" value="${esc(p.nombre || '')}"></td><td>${esc(p.email || '')}</td>
      <td><select class="usr-in" data-r="${p.id}" ${p.id === NUBE.user.id ? 'disabled title="No podés cambiar tu propio rol"' : ''}>${Object.entries(rolTxt).map(([k, l]) => `<option value="${k}" ${p.rol === k ? 'selected' : ''}>${l}</option>`).join('')}</select></td>
      <td>${fmtDate(localISO(new Date(p.creado)))}</td><td class="c"><button class="btn" data-g="${p.id}">Guardar</button></td></tr>`).join('')}
    </tbody></table></div>
    <p class="muted">Para quitarle el acceso a alguien, poné su rol en "Pendiente". Las contraseñas las elige cada usuario; si alguien la olvida, se puede cambiar desde el panel de Supabase (Authentication → Users).</p>`,
    buttons: [{ label: 'Cerrar', cls: 'primary' }] });
  $$('[data-g]', ov).forEach((b) => b.onclick = async () => {
    const id = b.dataset.g; const p = data.find((x) => x.id === id);
    const nombre = $(`[data-n="${id}"]`, ov).value.trim(); const rol = $(`[data-r="${id}"]`, ov).value;
    const { error: e2 } = await NUBE.client.from('perfiles').update({ nombre, rol }).eq('id', id);
    if (e2) { toast('No se pudo guardar: ' + e2.message); return; }
    if (p.rol !== rol) logAct('Usuarios', 'Cambio de rol', `${p.email}: ${rolTxt[p.rol]} → ${rolTxt[rol]}`);
    if (p.nombre !== nombre) logAct('Usuarios', 'Cambio de nombre', `${p.email}: ${nombre}`);
    Object.assign(p, { nombre, rol }); nubeUsuariosEnDB();
    if (id === NUBE.user.id) { sessionUser.nombre = nombre; CONFIG.usuario = nombre; applyBranding(); applyRole(); }
    toast('Usuario actualizado');
  });
}

/* ---------------- Primera vez: base vacía ---------------- */
function nubeOfrecerDatosIniciales() {
  let local = null;
  try { local = JSON.parse(localStorage.getItem(CONFIG.storageKey)); } catch (e) {}
  const hayLocal = local && Array.isArray(local.ventas) && (local.clientes || []).length;
  openModal({ title: 'Base de datos en la nube vacía', body: `
    <p>Es la primera vez que se usa la base de datos online. ¿Con qué datos querés empezar?</p>
    <ul class="muted" style="padding-left:18px;line-height:1.6">
      ${hayLocal ? `<li><b>Subir los datos de este navegador</b>: ${local.clientes.length} clientes, ${(local.productos || []).length} productos, ${local.ventas.length} ventas (incluye los datos de la empresa).</li>` : ''}
      <li><b>Datos de ejemplo</b>: clientes, productos y ventas ficticios para probar.</li>
      <li><b>Empezar vacío</b>: cargás tus productos y clientes reales desde cero.</li>
    </ul>`,
    buttons: [
      { label: 'Empezar vacío', fn: () => { db.config = { ...(hayLocal ? local.config || {} : {}) }; nubeAplicarInicial(); } },
      { label: 'Datos de ejemplo', fn: () => { const conf = db.config; db = Object.assign(generateSampleData(), { config: conf }); nubeAplicarInicial(); } },
      ...(hayLocal ? [{ label: 'Subir datos de este navegador', cls: 'primary', fn: () => { db = local; nubeAplicarInicial(); } }] : [])
    ] });
}
function nubeAplicarInicial() {
  db.usuarios = []; db.actividad = db.actividad || [];
  ensureDB(); nubeUsuariosEnDB();
  CONFIG.usuario = sessionUser.nombre;
  applyBranding(); applyRole();
  logAct('Configuración', 'Carga inicial de datos', `${db.clientes.length} clientes, ${db.productos.length} productos, ${db.ventas.length} ventas`);
  saveDB(); render(); toast('Subiendo datos a la nube…');
}

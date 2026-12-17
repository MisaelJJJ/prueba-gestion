/* =========================================================
   USUARIOS, PERMISOS Y DATOS DE LA EMPRESA
   Roles:
   - admin    → Administrativo: acceso total (configuración, usuarios,
                productos, precios, compras, anular/eliminar ventas, ajustes).
   - vendedor → Vendedor / Cajero: ventas, clientes, presupuestos, caja
                (recibos, pagos, cierre diario). Productos y stock solo lectura.
   Nota: es una app sin servidor; el PIN evita usos accidentales pero no es
   una protección fuerte (quien tenga acceso a la PC puede ver los datos).
   ========================================================= */
const DEFAULT_USERS = [
  { id: 'u1', usuario: 'admin', nombre: 'Administrativo', rol: 'admin', pin: '1234' },
  { id: 'u2', usuario: 'vendedor', nombre: 'Vendedor', rol: 'vendedor', pin: '0000' }
];
const ROLES = { admin: 'Administrativo', vendedor: 'Vendedor / Cajero' };
let sessionUser = null;

function ensureDB() {
  if (!Array.isArray(db.usuarios) || !db.usuarios.length) db.usuarios = DEFAULT_USERS.map((u) => ({ ...u }));
  if (!Array.isArray(db.cierres)) db.cierres = [];
  if (!Array.isArray(db.actividad)) db.actividad = [];
  if (!db.config || typeof db.config !== 'object') db.config = {};
  if (!db.seq) db.seq = { venta: 376281, presupuesto: 1200, compra: 5400 };
  ['clientes', 'productos', 'ventas', 'caja', 'compras', 'stock', 'presupuestos'].forEach((k) => { if (!Array.isArray(db[k])) db[k] = []; });
  if (typeof migrarCaja === 'function') migrarCaja();
  db.productos.forEach((p) => { if (p.costo == null) p.costo = Math.round((p.precio || 0) / 1.21 * 0.62); });
  Object.assign(CONFIG, db.config);
  if (db.config.apariencia && !(typeof NUBE !== 'undefined' && NUBE.client)) aplicarApariencia(db.config.apariencia);
  else reaplicarApariencia();
}
function currentUser() { return sessionUser || db.usuarios[0]; }
function isAdmin() { return !!sessionUser && sessionUser.rol === 'admin'; }

function startSession() {
  const id = prefs.sesion;
  const u = id && db.usuarios.find((x) => x.id === id);
  if (u) { setSessionUser(u); setModule(location.hash.slice(1) || 'inicio'); }
  else showLogin();
}
function setSessionUser(u) {
  sessionUser = u;
  CONFIG.usuario = u.nombre;
  prefs.sesion = u.id; savePrefs();
  applyBranding();
  applyRole();
}
function applyRole() {
  const admin = isAdmin();
  document.body.classList.toggle('role-admin', admin);
  document.body.classList.toggle('role-vendedor', !admin);
  $$('.tab').forEach((t) => { const m = MODULES[t.dataset.mod]; t.classList.toggle('hidden', !!(m && m.adminOnly && !admin)); });
  $$('.admin-only').forEach((el) => el.classList.toggle('hidden', !admin));
  $('#gearBtn').classList.toggle('hidden', !admin);
  $('#userBranch').textContent = `${CONFIG.sucursal} · ${ROLES[currentUser().rol] || ''}`;
}
function logout() {
  if (typeof NUBE !== 'undefined' && NUBE.activa) { nubeLogout(); return; }
  logAct('Sesión', 'Salida'); saveDB();
  sessionUser = null; delete prefs.sesion; savePrefs();
  $('#modalRoot').innerHTML = '';
  $('#main').classList.remove('side-open');
  showLogin();
}

function showLogin() {
  const el = $('#login');
  el.classList.remove('hidden');
  let elegido = null;
  el.innerHTML = `
    <div class="login-box">
      <img class="logo" src="${esc(logoURL())}" alt="Logo">
      <div class="login-company">${esc(CONFIG.empresa)}</div>
      <div class="login-sub">${marcaHTML()}</div>
      <div class="login-label">¿Quién ingresa?</div>
      <div class="login-users">${db.usuarios.map((u) => `
        <button class="login-user" data-u="${u.id}"><span class="avatar"><i data-icon="user"></i></span>
        <span><b>${esc(u.nombre)}</b><small>${esc(ROLES[u.rol] || u.rol)}</small></span></button>`).join('')}</div>
      <form id="loginForm" class="login-pin hidden" autocomplete="off">
        <label class="fld">PIN de <b id="loginName"></b><span class="pass-wrap"><input id="loginPin" type="password" inputmode="numeric" maxlength="12" autocomplete="off"><button type="button" class="ojo" data-ojo="loginPin" title="Mostrar PIN" aria-label="Mostrar PIN">${typeof OJO_SVG !== 'undefined' ? OJO_SVG : '👁'}</button></span></label>
        <button class="btn primary" type="submit">Ingresar</button>
        <div class="login-err" id="loginErr"></div>
      </form>
    </div>`;
  hydrateIcons(el);
  if (typeof activarOjos === 'function') activarOjos(el);
  $$('.login-user', el).forEach((b) => b.onclick = () => {
    elegido = db.usuarios.find((u) => u.id === b.dataset.u);
    $$('.login-user', el).forEach((x) => x.classList.toggle('on', x === b));
    $('#loginForm').classList.remove('hidden');
    $('#loginName').textContent = elegido.nombre;
    $('#loginErr').textContent = '';
    $('#loginPin').value = ''; $('#loginPin').focus();
  });
  $('#loginForm').onsubmit = (e) => {
    e.preventDefault();
    if (!elegido) return;
    if ($('#loginPin').value !== String(elegido.pin)) { $('#loginErr').textContent = 'PIN incorrecto'; $('#loginPin').select(); return; }
    el.classList.add('hidden'); el.innerHTML = '';
    setSessionUser(elegido);
    logAct('Sesión', 'Ingreso', ROLES[elegido.rol] || ''); saveDB();
    setModule('inicio');
    toast(`Hola, ${elegido.nombre}`);
  };
  if (db.usuarios.length === 1) $('.login-user', el).click();
}

/* ---------------- Gestión de usuarios (solo admin) ---------------- */
function openUsuarios() {
  if (!isAdmin()) return;
  if (typeof NUBE !== 'undefined' && NUBE.activa) { nubeUsuarios(); return; }
  const draw = (ov) => {
    $('#usrBody', ov).innerHTML = db.usuarios.map((u) => `<tr><td>${esc(u.nombre)}</td><td>${esc(u.usuario)}</td><td>${esc(ROLES[u.rol])}</td>
      <td class="c"><button class="btn" data-ue="${u.id}">Editar</button></td></tr>`).join('');
    $$('[data-ue]', ov).forEach((b) => b.onclick = () => editUsuario(db.usuarios.find((u) => u.id === b.dataset.ue), () => draw(ov)));
  };
  openModal({ title: 'Usuarios', body: `
    <p class="muted" style="margin-top:0">El <b>Administrativo</b> tiene acceso a todo. El <b>Vendedor / Cajero</b> puede vender, cobrar, manejar la caja y hacer el cierre diario, pero no accede a la configuración, precios, compras, ni puede anular o eliminar.</p>
    <div class="items-wrap" style="height:auto;max-height:300px"><table class="grid"><thead><tr><th>Nombre</th><th>Usuario</th><th>Rol</th><th></th></tr></thead><tbody id="usrBody"></tbody></table></div>`,
    buttons: [{ label: 'Agregar usuario', cls: 'green', fn: (ov) => { editUsuario(null, () => draw(ov)); return false; } }, { label: 'Cerrar', cls: 'primary' }],
    onOpen: (ov) => draw(ov) });
}
function editUsuario(u, after) {
  const isNew = !u;
  const buttons = [];
  if (!isNew) buttons.push({ label: 'Eliminar', cls: 'danger', fn: () => {
    if (u.id === currentUser().id) { toast('No podés eliminar el usuario con el que estás conectado.'); return false; }
    if (u.rol === 'admin' && db.usuarios.filter((x) => x.rol === 'admin').length === 1) { toast('Tiene que quedar al menos un administrativo.'); return false; }
    db.usuarios.splice(db.usuarios.indexOf(u), 1); saveDB(); after(); toast('Usuario eliminado');
  } });
  buttons.push({ label: 'Cancelar' });
  buttons.push({ label: 'Guardar', cls: 'primary', fn: (ov) => {
    const nombre = $('#ueN', ov).value.trim(), usuario = $('#ueU', ov).value.trim().toLowerCase(), rol = $('#ueR', ov).value, pin = $('#ueP', ov).value.trim();
    if (!nombre || !usuario) { toast('Completá nombre y usuario.'); return false; }
    if (!/^\d{4,8}$/.test(pin)) { toast('El PIN debe tener entre 4 y 8 números.'); return false; }
    if (db.usuarios.some((x) => x.usuario === usuario && x !== u)) { toast('Ya existe un usuario con ese nombre de usuario.'); return false; }
    if (!isNew && u.rol === 'admin' && rol !== 'admin' && db.usuarios.filter((x) => x.rol === 'admin').length === 1) { toast('Tiene que quedar al menos un administrativo.'); return false; }
    if (isNew) db.usuarios.push({ id: 'u' + Date.now(), nombre, usuario, rol, pin });
    else Object.assign(u, { nombre, usuario, rol, pin });
    saveDB();
    if (!isNew && u.id === currentUser().id) setSessionUser(u);
    after(); toast('Usuario guardado');
  } });
  openModal({ title: isNew ? 'Nuevo usuario' : 'Editar usuario', body: `<div class="form-grid">
    <label class="fld">Nombre (se muestra en ventas y tickets)<input id="ueN" value="${esc(u ? u.nombre : '')}"></label>
    <label class="fld">Usuario<input id="ueU" value="${esc(u ? u.usuario : '')}"></label>
    <label class="fld">Rol<select id="ueR">${Object.entries(ROLES).map(([k, l]) => `<option value="${k}" ${u && u.rol === k ? 'selected' : ''}>${l}</option>`).join('')}</select></label>
    <label class="fld">PIN (4 a 8 números)<input id="ueP" inputmode="numeric" value="${esc(u ? u.pin : '')}"></label></div>`, buttons });
}

/* ---------------- Datos de la empresa (admin edita, vendedor ve) ---------------- */
const EMPRESA_FIELDS = [
  ['razonSocial', 'Razón social / titular (ticket: "de ...")'], ['sucursal', 'Sucursal'],
  ['telefono', 'Teléfono (ticket)'], ['direccion', 'Dirección (ticket)'],
  ['cajaSeleccionada', 'Caja'], ['puntoVenta', 'Punto de venta'], ['pieTicket', 'Mensaje al pie del ticket']
];
function openEmpresa() {
  const admin = isAdmin();
  openModal({ title: 'Mi Empresa', body: `<div class="form-grid">${EMPRESA_FIELDS.map(([k, l]) => `
    <label class="fld ${['cajaSeleccionada', 'pieTicket', 'puntoVenta'].includes(k) ? 'full' : ''}">${l}<input id="em_${k}" value="${esc(CONFIG[k] || '')}" ${admin ? '' : 'readonly'}></label>`).join('')}</div>
    <p class="muted">El nombre, el logo y los colores se cambian en ${admin ? '<a class="login-link" id="emAp">Apariencia e inicio de sesión</a>' : 'Apariencia (solo administrativo)'}.</p>
    ${admin ? '' : '<p class="muted">Solo el usuario administrativo puede modificar estos datos.</p>'}`,
    buttons: admin ? [{ label: 'Cancelar' }, { label: 'Guardar', cls: 'primary', fn: (ov) => {
      EMPRESA_FIELDS.forEach(([k]) => { db.config[k] = $('#em_' + k, ov).value.trim(); });
      delete db.config.nombreSistema; delete db.config.empresa;
      Object.assign(CONFIG, db.config); reaplicarApariencia(); CONFIG.usuario = currentUser().nombre;
      logAct('Configuración', 'Datos de la empresa', 'Modificó los datos de la empresa');
      saveDB(); applyBranding(); applyRole(); render(); toast('Datos de la empresa guardados');
    } }] : [{ label: 'Cerrar', cls: 'primary' }],
    onOpen: (ov, close) => { const l = $('#emAp', ov); if (l) l.onclick = () => { close(); openApariencia(); }; } });
}

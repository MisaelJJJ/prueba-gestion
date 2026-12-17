/* =========================================================
   CONFIGURACIÓN  (cambiá acá el nombre del sistema y datos fijos)
   ========================================================= */
const CONFIG = {
  nombreSistema: 'MJJJ',
  empresa: 'Misael',
  usuario: 'Administrativo',
  sucursal: 'SUR',
  cajaSeleccionada: 'Caja Esquina - Caja N° 1 en Pesos ($) :: SUR - Catamarca (Catamarca)',
  puntoVenta: '[Nota de Pedido X] NDP [X] 0001',
  razonSocial: '',          // aparece en el ticket: "de ..."
  telefono: '',
  direccion: '',
  pieTicket: '¡Gracias por su compra!',
  filasPorPagina: 50,
  storageKey: 'prueba_gestion_db_v1',
  prefsKey: 'prueba_gestion_prefs_v1'
};

/* =========================================================
   ÍCONOS (SVG en línea, sin dependencias)
   ========================================================= */
const ICON_PATHS = {
  home: '<path d="M3 11l9-8 9 8"/><path d="M5 10v10h5v-6h4v6h5V10"/>',
  menu: '<path d="M3 6h18M3 12h18M3 18h18"/>',
  bell: '<path d="M18 8a6 6 0 10-12 0c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.7 21a2 2 0 01-3.4 0"/>',
  user: '<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 4-6 8-6s8 2 8 6"/>',
  building: '<rect x="4" y="3" width="16" height="18" rx="1"/><path d="M9 8h1M14 8h1M9 12h1M14 12h1M10 21v-4h4v4"/>',
  receipt: '<path d="M5 3h14v18l-3-2-2 2-2-2-2 2-2-2-3 2z"/><path d="M9 8h6M9 12h6"/>',
  gear: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 00.3 1.8l.1.1a2 2 0 11-2.8 2.8l-.1-.1a1.7 1.7 0 00-1.8-.3 1.7 1.7 0 00-1 1.5V21a2 2 0 11-4 0v-.1a1.7 1.7 0 00-1.1-1.5 1.7 1.7 0 00-1.8.3l-.1.1a2 2 0 11-2.8-2.8l.1-.1a1.7 1.7 0 00.3-1.8 1.7 1.7 0 00-1.5-1H3a2 2 0 110-4h.1a1.7 1.7 0 001.5-1.1 1.7 1.7 0 00-.3-1.8l-.1-.1a2 2 0 112.8-2.8l.1.1a1.7 1.7 0 001.8.3H9a1.7 1.7 0 001-1.5V3a2 2 0 114 0v.1a1.7 1.7 0 001 1.5 1.7 1.7 0 001.8-.3l.1-.1a2 2 0 112.8 2.8l-.1.1a1.7 1.7 0 00-.3 1.8V9a1.7 1.7 0 001.5 1H21a2 2 0 110 4h-.1a1.7 1.7 0 00-1.5 1z"/>',
  logout: '<path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4"/><path d="M16 17l5-5-5-5M21 12H9"/>',
  chart: '<path d="M6 20V10M12 20V4M18 20v-7"/>',
  chevLeft: '<path d="M15 18l-6-6 6-6"/>',
  chevRight: '<path d="M9 18l6-6-6-6"/>',
  close: '<path d="M18 6L6 18M6 6l12 12"/>',
  filter: '<path d="M22 3H2l8 9.5V19l4 2v-8.5z"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  printer: '<path d="M6 9V2h12v7"/><path d="M6 18H4a2 2 0 01-2-2v-5a2 2 0 012-2h16a2 2 0 012 2v5a2 2 0 01-2 2h-2"/><rect x="6" y="14" width="12" height="8"/>',
  headset: '<path d="M3 18v-6a9 9 0 0118 0v6"/><path d="M21 19a2 2 0 01-2 2h-1v-7h3zM3 19a2 2 0 002 2h1v-7H3z"/>',
  video: '<rect x="2" y="6" width="14" height="12" rx="2"/><path d="M22 8l-6 4 6 4z"/>',
  help: '<circle cx="12" cy="12" r="10"/><path d="M9.1 9a3 3 0 015.8 1c0 2-3 3-3 3M12 17h.01"/>',
  users: '<circle cx="9" cy="8" r="4"/><path d="M1 21c0-4 4-6 8-6s8 2 8 6"/><path d="M16 3.1a4 4 0 010 7.8M23 21c0-3-2-5-5-5.7"/>',
  cart: '<circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.7 13.4a2 2 0 002 1.6h9.7a2 2 0 002-1.6L23 6H6"/>',
  cash: '<rect x="2" y="6" width="20" height="12" rx="2"/><circle cx="12" cy="12" r="3"/><path d="M6 12h.01M18 12h.01"/>',
  box: '<path d="M21 16V8l-9-5-9 5v8l9 5 9-5z"/><path d="M3.3 7L12 12l8.7-5M12 22V12"/>',
  tag: '<path d="M20.6 13.4l-7.2 7.2a2 2 0 01-2.8 0L2 12V2h10l8.6 8.6a2 2 0 010 2.8z"/><circle cx="7" cy="7" r="1"/>',
  file: '<path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/><path d="M14 2v6h6M8 13h8M8 17h8"/>',
  truck: '<path d="M1 3h15v13H1zM16 8h4l3 3v5h-7z"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/>'
};
function icon(name) {
  return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${ICON_PATHS[name] || ''}</svg>`;
}
function hydrateIcons(root = document) {
  root.querySelectorAll('i[data-icon]').forEach((el) => { if (!el.firstChild) el.innerHTML = icon(el.dataset.icon); });
}

/* =========================================================
   UTILIDADES (formato argentino)
   ========================================================= */
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => Array.from(el.querySelectorAll(s));
function fmtNum(n, dec = 2) {
  n = Number(n) || 0;
  const neg = n < 0; n = Math.abs(n);
  let [i, d] = n.toFixed(dec).split('.');
  i = i.replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  return (neg ? '-' : '') + i + (dec ? ',' + d : '');
}
const fmtMoney = (n) => '$ ' + fmtNum(n, 2);
function parseNum(s) {
  if (typeof s === 'number') return s;
  s = String(s || '').replace(/[$\s%]/g, '');
  if (s.includes(',')) s = s.replace(/\./g, '').replace(',', '.');
  const v = parseFloat(s);
  return isNaN(v) ? 0 : v;
}
const pad = (n, l) => String(n).padStart(l, '0');
function todayISO() { const d = new Date(); return `${d.getFullYear()}-${pad(d.getMonth() + 1, 2)}-${pad(d.getDate(), 2)}`; }
function nowISO() { const d = new Date(); return `${todayISO()}T${pad(d.getHours(), 2)}:${pad(d.getMinutes(), 2)}:${pad(d.getSeconds(), 2)}`; }
function fmtDate(iso) { if (!iso) return ''; const [y, m, d] = iso.slice(0, 10).split('-'); return `${d}/${m}/${y}`; }
function daysBetween(iso) { return Math.round((new Date(todayISO()) - new Date(iso.slice(0, 10))) / 86400000); }
function esc(s) { return String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])); }
const stripTags = (s) => String(s ?? '').replace(/<[^>]*>/g, ' ');
const norm = (s) => String(s ?? '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
function newId() { return 'id' + Date.now().toString(36) + Math.random().toString(36).slice(2, 7); }

let toastTimer;
function toast(msg) {
  const t = $('#toast'); t.textContent = msg; t.classList.add('show');
  clearTimeout(toastTimer); toastTimer = setTimeout(() => t.classList.remove('show'), 2600);
}

/* =========================================================
   BASE DE DATOS (localStorage)
   ========================================================= */
let db;
function emptyDB() {
  return { clientes: [], productos: [], ventas: [], caja: [], compras: [], stock: [], presupuestos: [],
    seq: { venta: 376281, presupuesto: 1200, compra: 5400 }, _idc: 1 };
}
function loadDB() {
  try { db = JSON.parse(localStorage.getItem(CONFIG.storageKey)); } catch (e) { db = null; }
  if (!db || !db.clientes) { db = generateSampleData(); }
  ensureDB();
  saveDB();
}
function saveDB() {
  if (typeof NUBE !== 'undefined' && NUBE.activa) { nubeProgramarGuardado(); return; }
  try { localStorage.setItem(CONFIG.storageKey, JSON.stringify(db)); }
  catch (e) { toast('No se pudo guardar en el navegador (almacenamiento lleno o bloqueado).'); }
}
const findCliente = (id) => db.clientes.find((c) => c.id === id);
const findProducto = (id) => db.productos.find((p) => p.id === id);

/* =========================================================
   ESTADO DE LA INTERFAZ
   ========================================================= */
const prefs = (() => { try { return JSON.parse(localStorage.getItem(CONFIG.prefsKey)) || {}; } catch (e) { return {}; } })();
function savePrefs() { try { localStorage.setItem(CONFIG.prefsKey, JSON.stringify(prefs)); } catch (e) {} }
const state = {
  mod: 'inicio', q: '', page: 1,
  sort: {}, sel: {}, filters: {}, verEnPesos: true
};

/* =========================================================
   DEFINICIÓN DE MÓDULOS
   ========================================================= */
const estadoCls = (e) => ({ Aprobado: 'ok', Recibida: 'ok', Pendiente: 'warn', Rechazado: 'bad', Vencido: 'bad', Anulada: 'bad' }[e] || '');
const periodoFilter = {
  id: 'periodo', label: 'Período', options: ['Todo', 'Hoy', 'Últimos 7 días', 'Últimos 30 días', 'Este mes'],
  test: (r, v) => {
    if (v === 'Hoy') return r.fecha === todayISO();
    if (v === 'Últimos 7 días') return daysBetween(r.fecha) <= 7;
    if (v === 'Últimos 30 días') return daysBetween(r.fecha) <= 30;
    if (v === 'Este mes') return r.fecha.slice(0, 7) === todayISO().slice(0, 7);
    return true;
  }
};

const MODULES = {
  clientes: {
    title: 'Clientes', icon: 'users', desc: 'Fichas y cuentas corrientes',
    rows: () => db.clientes, defaultSort: { k: 'nombre', dir: 1 },
    columns: [
      { k: 'nombre', l: 'Apellido y Nombre / Razón' },
      { k: 'fantasia', l: 'Nombre de Fantasía' },
      { k: 'domicilio', l: 'Domicilio' },
      { k: 'doc', l: 'DNI / CUIT' },
      { k: 'celular', l: 'Celular' },
      { k: 'obs', l: 'Observaciones' },
      { k: 'obsVta', l: 'Obs. Vta.' },
      { k: 'saldo', l: 'Saldo', a: 'r', render: (r) => r.ctaHab ? fmtMoney(r.saldo) : '<span class="dehab">DESHAB.</span>', sortVal: (r) => r.ctaHab ? r.saldo : -1e15 }
    ],
    filters: [{ id: 'cta', label: 'Cuenta corriente', options: ['Todas', 'Con saldo', 'Sin saldo', 'Deshabilitada'],
      test: (r, v) => v === 'Con saldo' ? r.ctaHab && r.saldo > 0 : v === 'Sin saldo' ? r.ctaHab && !r.saldo : v === 'Deshabilitada' ? !r.ctaHab : true }],
    buttons: [{ label: 'Operaciones', badge: () => db.clientes.filter((c) => c.ctaHab && c.saldo > 0).length, menu: clientesOps }],
    onNew: () => openRecordForm('clientes'), onEdit: (r) => openRecordForm('clientes', r)
  },
  ventas: {
    title: 'Ventas', icon: 'cart', desc: 'Comprobantes de venta',
    rows: () => db.ventas, defaultSort: { k: 'fecha', dir: -1 }, onClick: (r) => openDetalleVenta(r),
    columns: [
      { k: 'fecha', l: 'Fecha', render: (r) => fmtDate(r.fecha), sortVal: (r) => r.fecha + pad(r.numero, 10) },
      { k: 'cliente', l: 'Cliente' },
      { k: 'comprobante', l: 'Comprobante' },
      { k: 'total', l: 'Total', a: 'r', render: (r) => fmtMoney(r.total) },
      { k: 'condicion', l: 'Condición', a: 'r' },
      { k: 'saldo', l: 'Saldo', a: 'r', render: (r) => r.anulada ? '<span class="st bad">Anulada</span>' : r.saldo > 0 ? fmtMoney(r.saldo) : 'Cobrado' },
      { k: 'obs', l: 'Obs.' }
    ],
    filters: [
      { id: 'cond', label: 'Condición', options: ['Todas', 'Contado Efectivo', 'Contado Mixto', 'Tarjeta Débito', 'Tarjeta Crédito', 'Cuenta Corriente'], test: (r, v) => v === 'Todas' || r.condicion === v },
      periodoFilter
    ],
    buttons: [
      { label: 'Otros', menu: () => [{ label: 'Ver detalle de la venta', fn: () => withSel('ventas', openDetalleVenta) }, { label: 'Imprimir ticket de la venta', fn: () => withSel('ventas', (v) => openTicket(v)) }, { label: 'Exportar a CSV (Excel)', fn: () => exportCSV() }] },
      { label: 'Venta Rápida', fn: () => openAltaVenta() },
      { label: 'Administrar', admin: true, menu: () => [{ label: 'Anular venta seleccionada', fn: () => withSel('ventas', anularVenta) }] },
      { label: 'Operaciones', badge: () => db.ventas.filter((v) => v.saldo > 0 && !v.anulada).length,
        menu: () => [{ label: 'Registrar cobro de la venta seleccionada', fn: () => withSel('ventas', cobrarVenta) }] }
    ],
    onNew: () => openAltaVenta(), onEdit: (r) => openDetalleVenta(r)
  },
  caja: {
    title: 'Caja', icon: 'cash', desc: 'Movimientos y saldos',
    rows: () => db.caja, defaultSort: { k: 'fecha', dir: -1 },
    columns: [
      { k: 'fecha', l: 'Fecha', render: (r) => fmtDate(r.fecha) },
      { k: 'movimiento', l: 'Movimiento' },
      { k: 'tercero', l: 'Cliente / Proveedor' },
      { k: 'comprobante', l: 'Comprobante' },
      { k: 'obs', l: 'Observaciones' },
      { k: 'efectivo', l: 'Efectivo', a: 'r', money: true, total: true },
      { k: 'valores', l: 'Valores', a: 'r', money: true, total: true },
      { k: 'bancos', l: 'Bancos', a: 'r', money: true, total: true },
      { k: 'tarjetas', l: 'Tarjetas', a: 'r', money: true, total: true },
      { k: 'retenc', l: 'Retenc.', a: 'r', money: true, total: true },
      { k: 'total', l: 'Total', a: 'r', money: true, total: true, get: (r) => r.efectivo + r.valores + r.bancos + r.tarjetas + r.retenc }
    ],
    filters: [{ id: 'mov', label: 'Movimiento', options: () => ['Todos', ...[...new Set(db.caja.map((r) => r.movimiento))].sort()], test: (r, v) => v === 'Todos' || r.movimiento === v }],
    saldoBar: true, preFilter: (r) => cajaPeriodoTest(r),
    getButtons: () => cajaButtons(),
    onNew: () => openRecordForm('caja'), onEdit: (r) => openRecordForm('caja', r), editAdmin: true
  },
  compras: {
    title: 'Compras', icon: 'truck', desc: 'Facturas de proveedores', adminOnly: true,
    rows: () => db.compras, defaultSort: { k: 'fecha', dir: -1 },
    columns: [
      { k: 'fecha', l: 'Fecha', render: (r) => fmtDate(r.fecha) },
      { k: 'proveedor', l: 'Proveedor' },
      { k: 'comprobante', l: 'Comprobante' },
      { k: 'total', l: 'Total', a: 'r', money: true, total: true },
      { k: 'condicion', l: 'Condición', a: 'r' },
      { k: 'estado', l: 'Estado', a: 'c', render: (r) => `<span class="st ${estadoCls(r.estado)}">${esc(r.estado)}</span>` }
    ],
    filters: [{ id: 'estado', label: 'Estado', options: ['Todos', 'Recibida', 'Pendiente'], test: (r, v) => v === 'Todos' || r.estado === v }, periodoFilter],
    buttons: [],
    onNew: () => openRecordForm('compras'), onEdit: (r) => openRecordForm('compras', r)
  },
  stock: {
    title: 'Stock', icon: 'box', desc: 'Movimientos de mercadería',
    rows: () => db.stock, defaultSort: { k: 'fecha', dir: -1 },
    columns: [
      { k: 'fecha', l: 'Fecha', render: (r) => fmtDate(r.fecha) },
      { k: 'producto', l: 'Producto' },
      { k: 'tipo', l: 'Movimiento' },
      { k: 'cantidad', l: 'Cantidad', a: 'r', render: (r) => (r.cantidad > 0 ? '+' : '') + fmtNum(r.cantidad) },
      { k: 'sucursal', l: 'Sucursal' },
      { k: 'comprobante', l: 'Comprobante' },
      { k: 'usuario', l: 'Usuario' }
    ],
    filters: [{ id: 'tipo', label: 'Movimiento', options: ['Todos', 'Egreso por Venta', 'Ingreso por Compra', 'Ajuste', 'Reingreso por Anulación'], test: (r, v) => v === 'Todos' || r.tipo === v }, periodoFilter],
    buttons: [],
    onNew: () => ajusteStock(), onEdit: null, newAdmin: true
  },
  productos: {
    title: 'Productos', icon: 'tag', desc: 'Artículos, precios y stock',
    rows: () => db.productos, defaultSort: { k: 'categoria', dir: 1 },
    columns: [
      { k: 'categoria', l: 'Categoría' },
      { k: 'marca', l: 'Marca' },
      { k: 'nombre', l: 'Producto', render: (r) => r.tag ? `<div class="cell2"><span>${esc(r.nombre)}</span><span class="tag">${esc(r.tag)}</span></div>` : esc(r.nombre), text: (r) => r.nombre + ' ' + (r.tag || '') },
      { k: 'codInt', l: 'Cód. Int.' },
      { k: 'stkTotal', l: 'Stk.Total', a: 'r', render: (r) => fmtNum(r.stkTotal) },
      { k: 'stkSuc', l: 'Stk.Suc.', a: 'r', render: (r) => r.stkSuc <= 0 ? `<div class="cell2" style="align-items:flex-end"><span>${fmtNum(r.stkSuc)}</span><span class="sinstock">Sin Stock</span></div>` : fmtNum(r.stkSuc) },
      { k: 'precio', l: 'Final (IVA inc.)', a: 'r', render: (r) => fmtMoney(r.precio) },
      { k: 'actualizado', l: 'Actualizado', render: (r) => fmtDate(r.actualizado) },
      { k: 'codBarras', l: 'Cód. Barras' }
    ],
    rowClass: (r) => r.stkSuc <= 0 ? 'nostock' : '',
    filters: [
      { id: 'cat', label: 'Categoría', options: () => ['Todas', ...[...new Set(db.productos.map((p) => p.categoria))].sort()], test: (r, v) => v === 'Todas' || r.categoria === v },
      { id: 'stk', label: 'Stock', options: ['Todos', 'Con stock', 'Sin stock'], test: (r, v) => v === 'Con stock' ? r.stkSuc > 0 : v === 'Sin stock' ? r.stkSuc <= 0 : true }
    ],
    alwaysFilterBar: true,
    buttons: [
      { label: 'Combo', admin: true, fn: () => toast('Armado de combos: disponible en una próxima versión.') },
      { label: 'Operaciones', admin: true, menu: () => [
        { label: 'Ajustar stock del producto seleccionado', fn: () => withSel('productos', (p) => ajusteStock(p)) },
        { label: 'Ver movimientos de stock del producto', fn: () => withSel('productos', verMovimientosProducto) }] },
      { label: 'Administrar', admin: true, menu: () => [
        { label: 'Editar producto seleccionado', fn: () => withSel('productos', (p) => openRecordForm('productos', p)) },
        { label: 'Exportar a CSV (Excel)', fn: () => exportCSV() }] },
      { label: 'Precios', admin: true, fn: () => actualizarPrecios() }
    ],
    onNew: () => openRecordForm('productos'), onEdit: (r) => openRecordForm('productos', r), newAdmin: true, editAdmin: true
  },
  presupuestos: {
    title: 'Presupuestos', icon: 'file', desc: 'Cotizaciones a clientes',
    rows: () => db.presupuestos, defaultSort: { k: 'fecha', dir: -1 },
    columns: [
      { k: 'fecha', l: 'Fecha', render: (r) => fmtDate(r.fecha) },
      { k: 'cliente', l: 'Cliente' },
      { k: 'numero', l: 'Número' },
      { k: 'total', l: 'Total', a: 'r', money: true, total: true },
      { k: 'estado', l: 'Estado', a: 'c', render: (r) => `<span class="st ${estadoCls(r.estado)}">${esc(r.estado)}</span>` },
      { k: 'obs', l: 'Obs.' }
    ],
    filters: [{ id: 'estado', label: 'Estado', options: ['Todos', 'Pendiente', 'Aprobado', 'Rechazado', 'Vencido'], test: (r, v) => v === 'Todos' || r.estado === v }, periodoFilter],
    buttons: [{ label: 'Operaciones', menu: () => ['Aprobado', 'Rechazado', 'Pendiente'].map((e) => ({ label: 'Marcar como ' + e, fn: () => withSel('presupuestos', (p) => { p.estado = e; logAct('Presupuestos', 'Cambio de estado', `${p.numero} · ${e}`); saveDB(); renderGrid(); toast('Presupuesto ' + e.toLowerCase()); }) })) }],
    onNew: () => openRecordForm('presupuestos'), onEdit: (r) => openRecordForm('presupuestos', r)
  }
};

/* Registro de actividad (solo administrativo) */
MODULES.actividad = {
  title: 'Actividad', icon: 'file', desc: 'Qué hizo cada usuario', adminOnly: true,
  rows: () => db.actividad || [], defaultSort: { k: 'ts', dir: -1 },
  columns: [
    { k: 'ts', l: 'Fecha y hora', render: (r) => fmtDateTime(r.ts) },
    { k: 'usuario', l: 'Usuario' },
    { k: 'modulo', l: 'Módulo' },
    { k: 'accion', l: 'Acción' },
    { k: 'detalle', l: 'Detalle' }
  ],
  filters: [
    { id: 'usr', label: 'Usuario', options: () => ['Todos', ...[...new Set((db.actividad || []).map((a) => a.usuario))].sort()], test: (r, v) => v === 'Todos' || r.usuario === v },
    { id: 'mod', label: 'Módulo', options: () => ['Todos', ...[...new Set((db.actividad || []).map((a) => a.modulo))].sort()], test: (r, v) => v === 'Todos' || r.modulo === v },
    { id: 'per', label: 'Período', options: ['Todo', 'Hoy', 'Últimos 7 días', 'Este mes'], test: (r, v) => periodoFilter.test({ fecha: (r.ts || '').slice(0, 10) }, v) }
  ],
  buttons: [{ label: 'Actualizar', fn: () => (typeof NUBE !== 'undefined' && NUBE.activa ? nubeCargarActividad().then(() => renderGrid()) : renderGrid()) }, { label: 'Exportar a CSV (Excel)', fn: () => exportCSV() }],
  newAdmin: true, onNew: null, onEdit: null
};
function logAct(modulo, accion, detalle = '') {
  const a = { id: newId(), ts: nowISO(), usuario: CONFIG.usuario, modulo, accion, detalle: String(detalle).slice(0, 500) };
  if (!Array.isArray(db.actividad)) db.actividad = [];
  db.actividad.push(a);
  if (db.actividad.length > 3000) db.actividad.splice(0, db.actividad.length - 3000);
  if (typeof NUBE !== 'undefined' && NUBE.activa) nubeRegistrarActividad(a);
}
function recDesc(mod, r) {
  if (!r) return '';
  if (mod === 'clientes') return `${r.nombre}${r.doc ? ' · ' + r.doc : ''}`;
  if (mod === 'productos') return `${r.nombre} · ${fmtMoney(r.precio)} · stock ${fmtNum(r.stkSuc)}`;
  if (mod === 'caja') return `${r.movimiento} · ${r.tercero || '-'} · ${fmtMoney((r.efectivo || 0) + (r.valores || 0) + (r.bancos || 0) + (r.tarjetas || 0) + (r.retenc || 0))}`;
  if (mod === 'compras') return `${r.proveedor} · ${r.comprobante} · ${fmtMoney(r.total)}`;
  if (mod === 'presupuestos') return `${r.numero} · ${r.cliente} · ${fmtMoney(r.total)}`;
  return r.id;
}

/* Formularios de alta/edición */
const FORMS = {
  clientes: { title: 'Cliente', fields: [
    { k: 'nombre', l: 'Apellido y Nombre / Razón', full: true, req: true, upper: true },
    { k: 'fantasia', l: 'Nombre de Fantasía', upper: true }, { k: 'doc', l: 'DNI / CUIT' },
    { k: 'domicilio', l: 'Domicilio', upper: true }, { k: 'celular', l: 'Celular' },
    { k: 'obs', l: 'Observaciones' }, { k: 'obsVta', l: 'Obs. Vta.' },
    { k: 'saldo', l: 'Saldo Cta. Cte.', type: 'money', admin: true }, { k: 'ctaHab', l: 'Cuenta corriente habilitada', type: 'check', def: true, admin: true }] },
  productos: { title: 'Producto', fields: [
    { k: 'nombre', l: 'Producto', full: true, req: true, upper: true },
    { k: 'categoria', l: 'Categoría', upper: true, list: () => [...new Set(db.productos.map((p) => p.categoria))] },
    { k: 'marca', l: 'Marca', upper: true, list: () => [...new Set(db.productos.map((p) => p.marca))] },
    { k: 'tag', l: 'Etiqueta (ej. XRE 300, PRECIO X METRO)', upper: true }, { k: 'codInt', l: 'Cód. Int.' },
    { k: 'precio', l: 'Precio Final (IVA inc.)', type: 'money', req: true }, { k: 'costo', l: 'Costo (sin IVA)', type: 'money' },
    { k: 'iva', l: 'I.V.A.', type: 'select', options: [['21', '21,0 %'], ['10.5', '10,5 %'], ['0', 'Exento']], def: '21', num: true },
    { k: 'stkSuc', l: 'Stock Sucursal', type: 'number' }, { k: 'stkTotal', l: 'Stock Total', type: 'number' },
    { k: 'codBarras', l: 'Cód. Barras' }] },
  compras: { title: 'Compra', fields: [
    { k: 'fecha', l: 'Fecha', type: 'date', def: todayISO }, { k: 'proveedor', l: 'Proveedor', req: true, upper: true, list: () => [...new Set(db.compras.map((c) => c.proveedor))] },
    { k: 'comprobante', l: 'Comprobante', def: () => `FC A 0003-${pad(db.seq.compra + 1, 8)}` }, { k: 'total', l: 'Total', type: 'money', req: true },
    { k: 'condicion', l: 'Condición', type: 'select', options: ['Contado', 'Cuenta Corriente', 'Transferencia'] },
    { k: 'estado', l: 'Estado', type: 'select', options: ['Recibida', 'Pendiente'] },
    { k: 'pagarCaja', l: 'Registrar pago en Caja (si es contado)', type: 'check', def: true, onlyNew: true }] },
  presupuestos: { title: 'Presupuesto', fields: [
    { k: 'fecha', l: 'Fecha', type: 'date', def: todayISO }, { k: 'cliente', l: 'Cliente', req: true, upper: true, list: () => db.clientes.map((c) => c.nombre) },
    { k: 'numero', l: 'Número', def: () => `PRE 0001-${pad(db.seq.presupuesto + 1, 8)}`, ro: true }, { k: 'total', l: 'Total', type: 'money', req: true },
    { k: 'estado', l: 'Estado', type: 'select', options: ['Pendiente', 'Aprobado', 'Rechazado', 'Vencido'] }, { k: 'obs', l: 'Observaciones' }] },
  caja: { title: 'Movimiento de Caja', fields: [
    { k: 'fecha', l: 'Fecha', type: 'date', def: todayISO },
    { k: 'movimiento', l: 'Movimiento', type: 'select', options: ['Ingreso', 'Egreso'] },
    { k: 'tercero', l: 'Cliente / Proveedor', upper: true }, { k: 'comprobante', l: 'Comprobante' },
    { k: 'medio', l: 'Medio', type: 'select', options: ['efectivo', 'valores', 'bancos', 'tarjetas', 'retenc'], labels: ['Efectivo', 'Valores', 'Bancos', 'Tarjetas', 'Retenciones'], onlyNew: true },
    { k: 'importe', l: 'Importe', type: 'money', req: true, onlyNew: true }, { k: 'obs', l: 'Observaciones', full: true }] }
};

/* =========================================================
   NAVEGACIÓN
   ========================================================= */
function setModule(mod) {
  if ((!MODULES[mod] && mod !== 'inicio') || (MODULES[mod] && MODULES[mod].adminOnly && !isAdmin())) mod = 'inicio';
  state.mod = mod; state.q = ''; state.page = 1;
  $$('.tab').forEach((t) => t.classList.toggle('active', t.dataset.mod === mod));
  $('#tabs').classList.remove('open');
  if (location.hash !== '#' + mod) history.replaceState(null, '', '#' + mod);
  renderBottomBar();
  render();
}
function render() { state.mod === 'inicio' ? renderHome() : renderGrid(); renderNotifications(); }

/* ---------------- INICIO ---------------- */
function renderHome() {
  const hoy = todayISO();
  const vHoy = db.ventas.filter((v) => v.fecha === hoy && !v.anulada);
  const mes = db.ventas.filter((v) => v.fecha.slice(0, 7) === hoy.slice(0, 7) && !v.anulada);
  const sinStk = db.productos.filter((p) => p.stkSuc <= 0).length;
  const cajaTot = db.caja.reduce((s, r) => s + r.efectivo + r.valores + r.bancos + r.tarjetas + r.retenc, 0);
  $('#view').innerHTML = `
    <div class="home">
      <h1>Bienvenido, ${esc(CONFIG.usuario)}</h1>
      <div class="sub">${esc(CONFIG.empresa)} · Sucursal ${esc(CONFIG.sucursal)} · ${fmtDate(hoy)}</div>
      <div class="kpis">
        <div class="kpi"><div class="kl">Ventas de hoy (${vHoy.length})</div><div class="kv">${fmtMoney(vHoy.reduce((s, v) => s + v.total, 0))}</div></div>
        <div class="kpi g"><div class="kl">Ventas del mes (${mes.length})</div><div class="kv">${fmtMoney(mes.reduce((s, v) => s + v.total, 0))}</div></div>
        <div class="kpi d"><div class="kl">Saldo de caja</div><div class="kv">${fmtMoney(cajaTot)}</div></div>
        <div class="kpi r"><div class="kl">Productos sin stock</div><div class="kv">${sinStk}</div></div>
      </div>
      <div class="cards">
        <div class="card" data-quick="venta"><div class="ci"><i data-icon="plus"></i></div><div><div class="ct">Nueva venta</div><div class="cs">Abrir Alta Venta</div></div></div>
        ${Object.entries(MODULES).filter(([, m]) => !m.adminOnly || isAdmin()).map(([k, m]) => `
          <div class="card" data-go="${k}"><div class="ci"><i data-icon="${m.icon}"></i></div>
          <div><div class="ct">${m.title}</div><div class="cs">${m.desc} · ${m.rows().length} registros</div></div></div>`).join('')}
      </div>
    </div>`;
  hydrateIcons($('#view'));
  $$('.card[data-go]').forEach((c) => c.onclick = () => setModule(c.dataset.go));
  $('.card[data-quick]').onclick = () => openAltaVenta();
  $('#pager').textContent = '-';
}

/* ---------------- GRILLA ---------------- */
function colValue(col, r) { return col.get ? col.get(r) : r[col.k]; }
function colText(col, r) {
  if (col.text) return col.text(r);
  if (col.money) return fmtMoney(colValue(col, r));
  if (col.render) return stripTags(col.render(r));
  return colValue(col, r);
}
function activeFilters(mod) {
  const m = MODULES[mod]; const f = state.filters[mod] || {};
  return (m.filters || []).filter((d) => { const opts = typeof d.options === 'function' ? d.options() : d.options; return f[d.id] && f[d.id] !== opts[0]; });
}
function getRows() {
  const m = MODULES[state.mod];
  let rows = m.rows().slice();
  if (m.preFilter) rows = rows.filter(m.preFilter);
  const f = state.filters[state.mod] || {};
  activeFilters(state.mod).forEach((d) => { rows = rows.filter((r) => d.test(r, f[d.id])); });
  const q = norm(state.q.trim());
  if (q) {
    const terms = q.split(/\s+/);
    rows = rows.filter((r) => { const txt = norm(m.columns.map((c) => colText(c, r)).join(' ')); return terms.every((t) => txt.includes(t)); });
  }
  const s = state.sort[state.mod] || m.defaultSort;
  if (s) {
    const col = m.columns.find((c) => c.k === s.k);
    const val = (r) => col.sortVal ? col.sortVal(r) : colValue(col, r);
    rows.sort((a, b) => {
      const x = val(a), y = val(b);
      const cmp = (typeof x === 'number' && typeof y === 'number') ? x - y : String(x ?? '').localeCompare(String(y ?? ''), 'es', { numeric: true });
      return cmp * s.dir;
    });
  }
  return rows;
}
function renderGrid() {
  const m = MODULES[state.mod];
  const rows = getRows();
  const PS = CONFIG.filasPorPagina;
  const pages = Math.max(1, Math.ceil(rows.length / PS));
  state.page = Math.min(Math.max(1, state.page), pages);
  const pageRows = rows.slice((state.page - 1) * PS, state.page * PS);
  const s = state.sort[state.mod] || m.defaultSort || {};
  const sel = state.sel[state.mod];

  // Barra de filtros activos
  const fa = activeFilters(state.mod);
  const f = state.filters[state.mod] || {};
  let fbar = '';
  if (m.alwaysFilterBar || fa.length) {
    fbar = `<div class="filterbar"><span class="lbl">Filtros:</span>
      ${m.alwaysFilterBar && state.verEnPesos ? '<span class="chip">VER EN PESOS <button data-rmpesos title="Quitar">✕</button></span>' : ''}
      ${fa.map((d) => `<span class="chip">${esc(d.label)}: ${esc(f[d.id])} <button data-rmf="${d.id}" title="Quitar">✕</button></span>`).join('')}
    </div>`;
  }

  let saldoRow = '';
  if (m.saldoBar) {
    const t = { efectivo: 0, valores: 0, bancos: 0, tarjetas: 0, retenc: 0 };
    db.caja.forEach((r) => Object.keys(t).forEach((k) => t[k] += r[k] || 0));
    const total = Object.values(t).reduce((a, b) => a + b, 0);
    saldoRow = `<tr class="saldo-row"><td colspan="${m.columns.length}">CAJA EN PESOS :: SALDOS:
      EFECTIVO:<b>${fmtMoney(t.efectivo)}</b> VALORES:<b>${fmtMoney(t.valores)}</b> BANCOS:<b>${fmtMoney(t.bancos)}</b>
      TARJETAS:<b>${fmtMoney(t.tarjetas)}</b> RETENCIONES:<b>${fmtMoney(t.retenc)}</b> TOTAL:<b>${fmtMoney(total)}</b></td></tr>`;
  }

  const thead = `<thead><tr>${m.columns.map((c) => `<th class="${c.a || ''}" data-sort="${c.k}">${esc(c.l)}${s.k === c.k ? `<span class="arr">${s.dir > 0 ? '▲' : '▼'}</span>` : ''}</th>`).join('')}</tr>${saldoRow}</thead>`;

  const tbody = pageRows.length ? pageRows.map((r) => `<tr data-id="${r.id}" class="${(m.rowClass ? m.rowClass(r) : '')} ${r.id === sel ? 'sel' : ''}">${
    m.columns.map((c) => `<td class="${c.a || ''}" title="${esc(colText(c, r))}">${c.render ? c.render(r) : c.money ? fmtMoney(colValue(c, r)) : esc(colValue(c, r))}</td>`).join('')}</tr>`).join('')
    : `<tr><td colspan="${m.columns.length}" class="empty">${m.rows().length ? 'No hay resultados para la búsqueda o filtros aplicados.' : 'Sin registros. Usá el botón + para agregar.'}</td></tr>`;

  let tfoot = '';
  if (m.columns.some((c) => c.total)) {
    tfoot = `<tfoot><tr>${m.columns.map((c, i) => `<td class="${c.a || ''}">${i === 0 ? 'Totales:' : c.total ? fmtMoney(rows.reduce((a, r) => a + (colValue(c, r) || 0), 0)) : ''}</td>`).join('')}</tr></tfoot>`;
  }

  $('#view').innerHTML = `${fbar}<div class="table-scroll" id="tscroll"><div class="print-title">${esc(CONFIG.empresa)} — ${m.title} — ${fmtDate(todayISO())}</div><table class="grid">${thead}<tbody>${tbody}</tbody>${tfoot}</table></div>`;
  $('#pager').textContent = `${state.page}/${pages}`;
  $('#pager').title = `${rows.length} registros`;

  // Eventos
  $$('th[data-sort]').forEach((th) => th.onclick = () => {
    const cur = state.sort[state.mod] || m.defaultSort || {};
    state.sort[state.mod] = { k: th.dataset.sort, dir: cur.k === th.dataset.sort ? -cur.dir : 1 };
    renderGrid();
  });
  const tb = $('table.grid tbody');
  tb.onclick = (e) => { const tr = e.target.closest('tr[data-id]'); if (!tr) return; state.sel[state.mod] = tr.dataset.id; $$('tr.sel', tb).forEach((x) => x.classList.remove('sel')); tr.classList.add('sel'); if (m.onClick) { const r = m.rows().find((x) => x.id === tr.dataset.id); if (r) m.onClick(r); } };
  tb.ondblclick = (e) => { const tr = e.target.closest('tr[data-id]'); if (!tr || !m.onEdit || m.onClick) return; if (m.editAdmin && !isAdmin()) { toast('Solo el usuario administrativo puede editar.'); return; } const r = m.rows().find((x) => x.id === tr.dataset.id); if (r) m.onEdit(r); };
  $$('[data-rmf]').forEach((b) => b.onclick = () => { delete (state.filters[state.mod] || {})[b.dataset.rmf]; state.page = 1; renderGrid(); renderBottomBar(); });
  const rp = $('[data-rmpesos]'); if (rp) rp.onclick = () => { state.verEnPesos = false; renderGrid(); renderBottomBar(); };
  updateBadges();
}

/* ---------------- BARRA INFERIOR ---------------- */
function visibleButtons(m) { return (m.getButtons ? m.getButtons() : m.buttons).filter((b) => !b.admin || isAdmin()); }
function renderBottomBar() {
  const left = $('#bbLeft');
  if (state.mod === 'inicio') { left.innerHTML = '<span class="muted" style="padding-left:6px">Elegí un módulo para comenzar</span>'; return; }
  const m = MODULES[state.mod];
  const btns = visibleButtons(m);
  left.innerHTML = `
    <button class="icon-btn" id="filterBtn" title="Filtros"><i data-icon="filter"></i><span class="badge" id="filterBadge"></span></button>
    <div class="search"><i data-icon="search"></i><input id="searchInput" placeholder="Buscar..." autocomplete="off"></div>
    ${m.newAdmin && !isAdmin() ? '' : '<button class="plus-btn" id="newBtn" title="Nuevo"><i data-icon="plus"></i></button>'}
    ${btns.map((b, i) => b.type === 'select'
      ? `<select class="txt-btn bb-select" data-bs="${i}" title="${esc(b.title || '')}">${b.options.map((o) => `<option ${b.value() === o ? 'selected' : ''}>${esc(o)}</option>`).join('')}</select>`
      : `<button class="txt-btn" data-bi="${i}">${esc(b.label)}${b.badge ? '<span class="badge"></span>' : ''}</button>`).join('')}
    <button class="icon-btn" id="printBtn" title="Imprimir"><i data-icon="printer"></i></button>`;
  hydrateIcons(left);
  const si = $('#searchInput'); si.value = state.q;
  si.oninput = () => { state.q = si.value; state.page = 1; renderGrid(); };
  si.onkeydown = (e) => { if (e.key === 'Escape') { si.value = ''; si.oninput(); } };
  if ($('#newBtn') && !m.onNew) $('#newBtn').remove();
  if ($('#newBtn')) $('#newBtn').onclick = () => m.onNew && m.onNew();
  $('#printBtn').onclick = () => window.print();
  $('#filterBtn').onclick = (e) => openFilterMenu(e.currentTarget);
  $$('[data-bi]', left).forEach((btn) => btn.onclick = (e) => {
    const b = btns[+btn.dataset.bi];
    if (b.menu) showMenu(e.currentTarget, b.menu().filter((it) => !it.admin || isAdmin()), b.menuTitle); else if (b.fn) b.fn();
  });
  $$('[data-bs]', left).forEach((sel) => sel.onchange = () => btns[+sel.dataset.bs].onChange(sel.value));
  updateBadges();
}
function updateBadges() {
  if (state.mod === 'inicio') return;
  const m = MODULES[state.mod];
  const btns = visibleButtons(m);
  $$('[data-bi]').forEach((btn) => { const b = btns[+btn.dataset.bi]; const bd = btn.querySelector('.badge'); if (b && b.badge && bd) { const n = b.badge(); bd.textContent = n > 0 ? n : ''; } });
  const fb = $('#filterBadge');
  if (fb) { const n = activeFilters(state.mod).length + (m.alwaysFilterBar && state.verEnPesos ? 1 : 0); fb.textContent = n || ''; }
}

/* ---------------- MENÚS EMERGENTES ---------------- */
function closeMenus() { $$('.popmenu').forEach((p) => p.remove()); }
function positionPop(pop, anchor) {
  const r = anchor.getBoundingClientRect();
  document.body.appendChild(pop);
  const w = pop.offsetWidth, h = pop.offsetHeight;
  let left = Math.min(r.left, window.innerWidth - w - 8);
  let top = r.top - h - 6; if (top < 8) top = r.bottom + 6;
  pop.style.left = Math.max(8, left) + 'px'; pop.style.top = top + 'px';
}
function showMenu(anchor, items, title) {
  closeMenus();
  const pop = document.createElement('div'); pop.className = 'popmenu';
  if (title) { const h = document.createElement('div'); h.className = 'pm-title'; h.textContent = title; pop.appendChild(h); }
  items.forEach((it) => { const a = document.createElement('a'); a.textContent = it.label; a.onclick = (e) => { e.stopPropagation(); closeMenus(); it.fn(); }; pop.appendChild(a); });
  positionPop(pop, anchor);
  setTimeout(() => document.addEventListener('click', closeMenus, { once: true }), 0);
}
function openFilterMenu(anchor) {
  closeMenus();
  const m = MODULES[state.mod];
  const f = state.filters[state.mod] = state.filters[state.mod] || {};
  const pop = document.createElement('div'); pop.className = 'popmenu';
  pop.innerHTML = `<div class="ph">Filtros de ${m.title}</div><div class="frm">${(m.filters || []).map((d) => {
    const opts = typeof d.options === 'function' ? d.options() : d.options;
    return `<label>${esc(d.label)}<select data-fid="${d.id}">${opts.map((o) => `<option ${f[d.id] === o ? 'selected' : ''}>${esc(o)}</option>`).join('')}</select></label>`;
  }).join('')}
  ${m.alwaysFilterBar ? `<label style="flex-direction:row;align-items:center;gap:6px"><input type="checkbox" id="fPesos" ${state.verEnPesos ? 'checked' : ''}> Ver en pesos</label>` : ''}
  <button class="btn" id="fClear">Limpiar filtros</button></div>`;
  pop.onclick = (e) => e.stopPropagation();
  $$('select', pop).forEach((s) => s.onchange = () => { f[s.dataset.fid] = s.value; state.page = 1; renderGrid(); });
  const fp = $('#fPesos', pop); if (fp) fp.onchange = () => { state.verEnPesos = fp.checked; renderGrid(); };
  $('#fClear', pop).onclick = () => { state.filters[state.mod] = {}; state.verEnPesos = true; closeMenus(); state.page = 1; renderGrid(); };
  positionPop(pop, anchor);
  setTimeout(() => document.addEventListener('click', closeMenus, { once: true }), 0);
}

/* =========================================================
   MODALES
   ========================================================= */
function openModal({ title, body, wide = false, buttons = [], headIcons = false, onOpen, cls = '' }) {
  const ov = document.createElement('div'); ov.className = 'overlay';
  ov.innerHTML = `<div class="modal ${wide ? 'wide' : ''} ${cls}" role="dialog">
    <div class="modal-head"><h3>${esc(title)}</h3>
      ${headIcons ? `<button class="icon-btn" data-hv title="Video tutorial"><i data-icon="video"></i></button><button class="icon-btn" data-hh title="Ayuda"><i data-icon="help"></i></button>` : ''}
      <button class="icon-btn" data-close title="Cerrar"><i data-icon="close"></i></button></div>
    <div class="modal-body">${body}</div>
    ${buttons.length ? `<div class="modal-foot">${buttons.map((b, i) => `<button class="btn ${b.cls || ''}" data-mb="${i}">${esc(b.label)}</button>`).join('')}</div>` : ''}
  </div>`;
  $('#modalRoot').appendChild(ov);
  hydrateIcons(ov);
  const close = () => { ov.remove(); document.removeEventListener('keydown', onKey); };
  const onKey = (e) => { if (e.key === 'Escape' && $('#modalRoot').lastElementChild === ov) close(); };
  document.addEventListener('keydown', onKey);
  $('[data-close]', ov).onclick = close;
  const hv = $('[data-hv]', ov); if (hv) hv.onclick = () => toast('Video tutorial: próximamente.');
  const hh = $('[data-hh]', ov); if (hh) hh.onclick = () => openHelp();
  $$('[data-mb]', ov).forEach((btn) => btn.onclick = () => { const b = buttons[+btn.dataset.mb]; if (b.fn) { const res = b.fn(ov, close); if (res && typeof res.then === 'function') { const all = $$('[data-mb]', ov); all.forEach((x) => { x.disabled = true; }); res.then((r) => { all.forEach((x) => { x.disabled = false; }); if (r !== false) close(); }).catch((e) => { all.forEach((x) => { x.disabled = false; }); toast('Error: ' + (e.message || e)); }); } else if (res !== false) close(); } else close(); });
  if (onOpen) onOpen(ov, close);
  return { ov, close };
}
function confirmBox(msg, onYes, yesLabel = 'Aceptar') {
  openModal({ title: 'Confirmar', body: `<p style="margin:4px 0 8px">${msg}</p>`, buttons: [{ label: 'Cancelar' }, { label: yesLabel, cls: 'primary', fn: () => { onYes(); } }] });
}
function withSel(mod, fn) {
  const id = state.sel[mod]; const r = id && MODULES[mod].rows().find((x) => x.id === id);
  if (!r) { toast('Primero seleccioná una fila de la tabla.'); return; }
  fn(r);
}

/* ---------------- Formulario genérico ---------------- */
function openRecordForm(mod, rec) {
  const F = FORMS[mod]; const isNew = !rec;
  const fields = F.fields.filter((f) => !(f.onlyNew && !isNew));
  const val = (f) => { if (rec) return rec[f.k]; return typeof f.def === 'function' ? f.def() : f.def ?? ''; };
  const html = `<div class="form-grid">${fields.map((f) => {
    const v = val(f); const id = 'ff_' + f.k; const lock = f.admin && !isAdmin() ? 'disabled' : '';
    if (f.type === 'check') return `<label class="fld chk full"><input type="checkbox" id="${id}" ${v ? 'checked' : ''} ${lock}> ${esc(f.l)}</label>`;
    let input;
    if (f.type === 'select') {
      input = `<select id="${id}">${f.options.map((o, i) => { const [ov, ol] = Array.isArray(o) ? o : [o, f.labels ? f.labels[i] : o]; return `<option value="${esc(ov)}" ${String(v) === String(ov) ? 'selected' : ''}>${esc(ol)}</option>`; }).join('')}</select>`;
    } else if (f.type === 'date') input = `<input type="date" id="${id}" value="${esc(v)}">`;
    else if (f.type === 'money') input = `<input id="${id}" class="num" value="${v === '' || v == null ? '' : fmtNum(v)}" inputmode="decimal" ${lock ? 'readonly' : ''}>`;
    else if (f.type === 'number') input = `<input id="${id}" class="num" value="${v === '' ? 0 : fmtNum(v)}" inputmode="decimal">`;
    else input = `<input id="${id}" value="${esc(v)}" ${f.ro ? 'readonly' : ''} ${f.list ? `list="dl_${f.k}"` : ''}>${f.list ? `<datalist id="dl_${f.k}">${f.list().map((o) => `<option value="${esc(o)}">`).join('')}</datalist>` : ''}`;
    return `<label class="fld ${f.full ? 'full' : ''}">${esc(f.l)}${f.req ? ' *' : ''}${input}</label>`;
  }).join('')}</div>`;
  const buttons = [];
  if (!isNew && isAdmin()) buttons.push({ label: 'Eliminar', cls: 'danger', fn: () => { confirmBox('¿Eliminar este registro? Esta acción no se puede deshacer.', () => { const arr = MODULES[mod].rows(); arr.splice(arr.indexOf(rec), 1); logAct(MODULES[mod].title, 'Eliminación', recDesc(mod, rec)); saveDB(); renderGrid(); toast('Registro eliminado'); }, 'Eliminar'); } });
  buttons.push({ label: 'Cancelar' });
  buttons.push({ label: 'Aceptar', cls: 'primary', fn: (ov) => {
    const data = {};
    for (const f of fields) {
      const el = $('#ff_' + f.k, ov);
      let v = f.type === 'check' ? el.checked : el.value;
      if (f.type === 'money' || f.type === 'number' || f.num) v = parseNum(v);
      if (typeof v === 'string') { v = v.trim(); if (f.upper) v = v.toUpperCase(); }
      if (f.req && (v === '' || (f.type === 'money' && !v))) { toast(`Completá el campo "${f.l}".`); el.focus(); return false; }
      data[f.k] = v;
    }
    saveRecord(mod, rec, data);
  } });
  openModal({ title: (isNew ? 'Alta ' : 'Editar ') + F.title, body: html, buttons, headIcons: true,
    onOpen: (ov) => { const first = $('input:not([readonly]), select', ov); if (first) first.focus(); } });
}
function saveRecord(mod, rec, data) {
  if (mod === 'caja' && !rec) {
    const r = { id: newId(), ts: nowISO(), usuario: CONFIG.usuario, fecha: data.fecha, movimiento: data.movimiento, tercero: data.tercero, comprobante: data.comprobante, obs: data.obs, efectivo: 0, valores: 0, bancos: 0, tarjetas: 0, retenc: 0 };
    r[data.medio] = data.movimiento === 'Egreso' ? -Math.abs(data.importe) : Math.abs(data.importe);
    db.caja.push(r);
  } else if (rec) {
    Object.assign(rec, data);
    if (mod === 'productos') rec.actualizado = todayISO();
  } else {
    const r = { id: newId(), ...data };
    if (mod === 'productos') { r.actualizado = todayISO(); if (!r.codInt) r.codInt = String(1000 + db.productos.length * 7); if (!r.stkTotal) r.stkTotal = r.stkSuc; }
    if (mod === 'compras') {
      db.seq.compra++;
      if (r.pagarCaja && r.condicion !== 'Cuenta Corriente') db.caja.push({ id: newId(), ts: nowISO(), usuario: CONFIG.usuario, fecha: r.fecha, movimiento: 'Pago a proveedor', tercero: r.proveedor, comprobante: r.comprobante, obs: '', efectivo: r.condicion === 'Contado' ? -r.total : 0, valores: 0, bancos: r.condicion === 'Transferencia' ? -r.total : 0, tarjetas: 0, retenc: 0 });
      delete r.pagarCaja;
    }
    if (mod === 'presupuestos') { db.seq.presupuesto++; const c = db.clientes.find((x) => x.nombre === r.cliente); r.clienteId = c ? c.id : null; }
    MODULES[mod].rows().push(r);
    state.sel[mod] = r.id;
  }
  logAct(MODULES[mod].title, rec ? 'Modificación' : 'Alta', recDesc(mod, rec || MODULES[mod].rows()[MODULES[mod].rows().length - 1]));
  saveDB(); render(); toast('Guardado correctamente');
}

/* =========================================================
   ALTA VENTA
   ========================================================= */
function attachAutocomplete(input, source, onPick) {
  const list = input.parentElement.querySelector('.acl');
  let items = [], hl = -1;
  const draw = () => {
    items = source(input.value);
    list.innerHTML = items.map((it, i) => `<div data-i="${i}" class="${i === hl ? 'hl' : ''}">${esc(it.label)}${it.sub ? `<small>${esc(it.sub)}</small>` : ''}</div>`).join('');
    list.classList.toggle('open', items.length > 0 && document.activeElement === input);
  };
  input.addEventListener('input', () => { hl = 0; draw(); });
  input.addEventListener('focus', draw);
  input.addEventListener('blur', () => setTimeout(() => list.classList.remove('open'), 150));
  input.addEventListener('keydown', (e) => {
    if (!list.classList.contains('open')) return;
    if (e.key === 'ArrowDown') { hl = Math.min(items.length - 1, hl + 1); draw(); e.preventDefault(); }
    else if (e.key === 'ArrowUp') { hl = Math.max(0, hl - 1); draw(); e.preventDefault(); }
    else if (e.key === 'Enter' && items[hl < 0 ? 0 : hl]) { e.preventDefault(); e.stopPropagation(); pick(items[hl < 0 ? 0 : hl]); }
    else if (e.key === 'Escape') { list.classList.remove('open'); e.stopPropagation(); }
  });
  list.addEventListener('mousedown', (e) => { const d = e.target.closest('[data-i]'); if (d) { e.preventDefault(); pick(items[+d.dataset.i]); } });
  function pick(it) { list.classList.remove('open'); hl = -1; onPick(it); }
}

function openAltaVenta(pre = {}) {
  const v = { items: (pre.items || []).map((i) => ({ ...i })), cliente: (pre.clienteId && findCliente(pre.clienteId)) || db.clientes.find((c) => c.nombre === 'CONSUMIDOR FINAL') || null, prod: null };
  const opt = (arr) => arr.map((o) => `<option>${esc(o)}</option>`).join('');
  const body = `
  <div class="tabs2"><button class="on" data-t="gen">General</button><button data-t="perc">Percepciones</button></div>
  <div data-p="gen">
    <div class="frow">
      <label class="f w2">Fecha<input type="date" id="avFecha" value="${todayISO()}"></label>
      <label class="f w5">Cliente<div class="ac withicon"><i data-icon="search"></i><input id="avCli" autocomplete="off" placeholder="Buscar por nombre, DNI o celular..." value="${esc(v.cliente ? v.cliente.nombre : '')}"><div class="acl"></div></div></label>
      <div class="f w2 saldo-cc">Saldo Cta.Cte:<b id="avSaldo">$ 0,00</b></div>
      <label class="f w1">Moneda<select><option>Pesos</option></select></label>
      <label class="f w1">Cotiz.<input class="num" value="1,00" readonly></label>
      <label class="f w2">Lista de Precios<select><option>General</option></select></label>
    </div>
    <div class="frow">
      <fieldset class="green f w3"><legend>Forma de Pago</legend><select id="avPago">${opt(['Contado Mixto', 'Contado Efectivo', 'Tarjeta Débito', 'Tarjeta Crédito', 'Cuenta Corriente'])}</select></fieldset>
      <label class="f w4">Punto de Venta<select><option>${esc(CONFIG.puntoVenta)}</option></select></label>
      <label class="f w2">Número<input id="avNum" class="num" readonly value="${pad(db.seq.venta + 1, 8)}"></label>
      <label class="f w2">Vendedor<select id="avVend">${db.usuarios.map((u) => `<option ${u.id === currentUser().id ? 'selected' : ''}>${esc(u.nombre)}</option>`).join('')}</select></label>
    </div>
    <div class="frow load">
      <label class="f w5">Producto / Concepto<div class="ac withicon"><i data-icon="filter"></i><input id="avProd" autocomplete="off" placeholder="Buscar producto (nombre, código, marca) o escribir un concepto"><div class="acl"></div></div></label>
      <label class="f w1">I.V.A.<select id="avIva"><option value="21">21,0 %</option><option value="10.5">10,5 %</option><option value="0">Exento</option></select></label>
      <label class="f w1">Cantidad<input id="avCant" class="num" value="1,00" inputmode="decimal"></label>
      <label class="f w1">% Rec.<input id="avRec" class="num" value="0,00" inputmode="decimal"></label>
      <label class="f w2">P.Unitario<input id="avPU" class="num" value="0,00" inputmode="decimal"></label>
      <button class="btn green" id="avAdd" style="flex:0 0 auto">Añadir</button>
    </div>
    <div class="items-wrap"><table class="grid"><thead><tr><th class="r">Cant.</th><th>Descripción</th><th class="r">Alícuota</th><th class="r">% Rec.</th><th class="r">P.Unitario</th><th class="r">Sub Total</th><th></th></tr></thead><tbody id="avItems"></tbody></table></div>
    <div class="items-foot"><span id="avCount">0 ítems 0 unidades</span><span class="vs">VISTA SIMPLE</span></div>
    <div class="totals">
      <div><small>Trib. y Percep.</small><b id="tPerc">$ 0,00</b></div>
      <div><small>Gravado</small><b id="tGrav">$ 0,00</b></div>
      <div><small>IVA 21%</small><b id="tI21">$ 0,00</b></div>
      <div><small>IVA 10,5%</small><b id="tI105">$ 0,00</b></div>
      <div><small>Exento / No Grav.</small><b id="tExe">$ 0,00</b></div>
      <div class="tt"><small>Total</small><b id="tTot">$ 0,00</b></div>
    </div>
    <label class="print-chk"><input type="checkbox" id="avPrint" ${prefs.autoTicket === false ? '' : 'checked'}> Mostrar ticket para imprimir al aceptar</label>
    <div class="caja-strip">Caja Seleccionada: <b>${esc(CONFIG.cajaSeleccionada)}</b></div>
    <div class="frow">
      <label class="f w1">Rec.(%)<input id="avRecG" class="num" value="0,00" inputmode="decimal"></label>
      <label class="f w2">Rec.($) Final<input id="avRecGP" class="num" value="0,00" readonly></label>
      <label class="f w5">Observaciones<input id="avObs" value="${esc(pre.obs || '')}"></label>
      <label class="f w2">Canal de venta<select id="avCanal">${opt(['Todos', 'Mostrador', 'WhatsApp', 'Redes sociales', 'Teléfono'])}</select></label>
    </div>
    <fieldset class="green"><legend>Método de Entrega</legend>
      <div class="entrega">
        <div><select id="avEntrega">${opt(['Entrega total SIN Remito (Mueve Stock)', 'Entrega total CON Remito (Mueve Stock)', 'Entrega pendiente (No mueve Stock)'])}</select></div>
        <div>Domicilio de Entrega<span class="dom" id="avDom">SELECCIONE UN CLIENTE</span></div>
      </div>
    </fieldset>
  </div>
  <div data-p="perc" class="hidden">
    <div class="form-grid">
      <label class="fld">Percepción IIBB (%)<input id="pIIBB" class="num" value="0,00"></label>
      <label class="fld">Percepción IVA (%)<input id="pIVA" class="num" value="0,00"></label>
      <label class="fld">Otros tributos ($)<input id="pOtros" class="num" value="0,00"></label>
      <div class="fld full muted">Los porcentajes se aplican sobre el importe gravado y se suman en "Trib. y Percep.".</div>
    </div>
  </div>`;

  const { ov } = openModal({
    title: 'Alta Venta', body, wide: true, headIcons: true,
    buttons: [
      { label: 'Aceptar y Nuevo', fn: async (o) => { if (!(await aceptar(o))) return false; resetForm(o); return false; } },
      { label: 'Aceptar', cls: 'primary', fn: async (o) => ((await aceptar(o)) ? undefined : false) }
    ]
  });

  const q = (s) => $(s, ov);
  $$('.tabs2 button', ov).forEach((b) => b.onclick = () => {
    $$('.tabs2 button', ov).forEach((x) => x.classList.toggle('on', x === b));
    $$('[data-p]', ov).forEach((p) => p.classList.toggle('hidden', p.dataset.p !== b.dataset.t));
  });

  function setCliente(c) {
    v.cliente = c;
    q('#avCli').value = c ? c.nombre : '';
    const sb = q('#avSaldo');
    if (c && !c.ctaHab) { sb.textContent = 'DESHAB.'; sb.className = 'neg'; }
    else { sb.textContent = fmtMoney(c ? c.saldo : 0); sb.className = c && c.saldo > 0 ? 'neg' : ''; }
    q('#avDom').textContent = c ? (c.domicilio && c.domicilio !== '-' ? c.domicilio : 'SIN DOMICILIO CARGADO') : 'SELECCIONE UN CLIENTE';
  }
  attachAutocomplete(q('#avCli'), (txt) => {
    const t = norm(txt.trim()); if (!t) return db.clientes.slice(0, 12).map((c) => ({ label: c.nombre, sub: `${c.doc} · ${c.domicilio}`, c }));
    return db.clientes.filter((c) => norm(`${c.nombre} ${c.fantasia} ${c.doc} ${c.celular}`).includes(t)).slice(0, 15).map((c) => ({ label: c.nombre, sub: `${c.doc} · ${c.celular || ''} · Saldo: ${c.ctaHab ? fmtMoney(c.saldo) : 'DESHAB.'}`, c }));
  }, (it) => { setCliente(it.c); q('#avProd').focus(); });
  q('#avCli').addEventListener('change', () => { if (!v.cliente || q('#avCli').value !== v.cliente.nombre) setCliente(null); });

  attachAutocomplete(q('#avProd'), (txt) => {
    const terms = norm(txt.trim()).split(/\s+/).filter(Boolean); if (!terms.length) return [];
    return db.productos.filter((p) => { const s = norm(`${p.nombre} ${p.tag} ${p.marca} ${p.categoria} ${p.codInt} ${p.codBarras}`); return terms.every((x) => s.includes(x)); })
      .slice(0, 20).map((p) => ({ label: p.nombre + (p.tag ? ` [${p.tag}]` : ''), sub: `${p.marca} · Cód. ${p.codInt} · Stock: ${fmtNum(p.stkSuc)} · ${fmtMoney(p.precio)}`, p }));
  }, (it) => {
    v.prod = it.p; q('#avProd').value = it.p.nombre; q('#avPU').value = fmtNum(it.p.precio); q('#avIva').value = String(it.p.iva ?? 21);
    q('#avCant').select(); q('#avCant').focus();
  });
  q('#avProd').addEventListener('input', () => { v.prod = null; });

  function addItem() {
    const desc = q('#avProd').value.trim();
    const cant = parseNum(q('#avCant').value), pu = parseNum(q('#avPU').value), rec = parseNum(q('#avRec').value), iva = parseFloat(q('#avIva').value);
    if (!desc) { toast('Elegí un producto o escribí un concepto.'); q('#avProd').focus(); return; }
    if (cant <= 0) { toast('La cantidad debe ser mayor a 0.'); return; }
    if (pu <= 0) { toast('Ingresá el precio unitario.'); q('#avPU').focus(); return; }
    if (v.prod) {
      const ya = v.items.filter((i) => i.productoId === v.prod.id).reduce((s, i) => s + i.cant, 0);
      if (ya + cant > v.prod.stkSuc) toast(`Atención: stock disponible ${fmtNum(v.prod.stkSuc)} — quedará en negativo.`);
    }
    v.items.push({ productoId: v.prod ? v.prod.id : null, desc: v.prod ? v.prod.nombre : desc.toUpperCase(), cant, iva, rec, pu, sub: cant * pu * (1 + rec / 100) });
    v.prod = null; q('#avProd').value = ''; q('#avCant').value = '1,00'; q('#avRec').value = '0,00'; q('#avPU').value = '0,00'; q('#avIva').value = '21';
    drawItems(); q('#avProd').focus();
  }
  q('#avAdd').onclick = addItem;
  ['#avCant', '#avRec', '#avPU'].forEach((s) => q(s).addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); addItem(); } }));
  q('#avProd').addEventListener('keydown', (e) => { if (e.key === 'Enter' && !e.defaultPrevented) { e.preventDefault(); q('#avPU').focus(); q('#avPU').select(); } });
  ['#avRecG', '#pIIBB', '#pIVA', '#pOtros'].forEach((s) => q(s).addEventListener('input', recalc));
  $$('input.num', ov).forEach((el) => { if (!el.readOnly) el.addEventListener('blur', () => { el.value = fmtNum(parseNum(el.value)); recalc(); }); });

  function drawItems() {
    q('#avItems').innerHTML = v.items.map((it, i) => `<tr><td class="r">${fmtNum(it.cant)}</td><td>${esc(it.desc)}</td><td class="r">${it.iva ? fmtNum(it.iva, 1) + ' %' : 'Exento'}</td><td class="r">${fmtNum(it.rec)}</td><td class="r">${fmtMoney(it.pu)}</td><td class="r">${fmtMoney(it.sub)}</td><td class="c"><button class="del-x" data-del="${i}" title="Quitar">✕</button></td></tr>`).join('')
      || '<tr><td colspan="7" class="muted" style="text-align:center">Agregá productos con el buscador de arriba</td></tr>';
    $$('[data-del]', ov).forEach((b) => b.onclick = () => { v.items.splice(+b.dataset.del, 1); drawItems(); });
    q('#avCount').textContent = `${v.items.length} ítems ${fmtNum(v.items.reduce((s, i) => s + i.cant, 0), v.items.some((i) => i.cant % 1) ? 2 : 0)} unidades`;
    recalc();
  }
  function calc() {
    const recPct = parseNum(q('#avRecG').value); const factor = 1 + recPct / 100;
    let grav = 0, i21 = 0, i105 = 0, exe = 0, base = 0;
    v.items.forEach((it) => {
      const fin = it.sub * factor; base += it.sub;
      if (it.iva > 0) { const net = fin / (1 + it.iva / 100); grav += net; if (it.iva === 21) i21 += fin - net; else i105 += fin - net; }
      else exe += fin;
    });
    const recAmt = base * recPct / 100;
    const perc = grav * (parseNum(q('#pIIBB').value) + parseNum(q('#pIVA').value)) / 100 + parseNum(q('#pOtros').value);
    const total = base + recAmt + perc;
    return { grav, i21, i105, exe, recAmt, perc, total, recPct };
  }
  function recalc() {
    const t = calc();
    q('#tPerc').textContent = fmtMoney(t.perc); q('#tGrav').textContent = fmtMoney(t.grav); q('#tI21').textContent = fmtMoney(t.i21);
    q('#tI105').textContent = fmtMoney(t.i105); q('#tExe').textContent = fmtMoney(t.exe); q('#tTot').textContent = fmtMoney(t.total);
    q('#avRecGP').value = fmtNum(t.recAmt);
  }
  async function aceptar() {
    if (!v.items.length) { toast('Agregá al menos un ítem a la venta.'); return false; }
    const cond = q('#avPago').value;
    if (!v.cliente && q('#avCli').value.trim()) { toast('Elegí un cliente de la lista (o dejá el campo vacío para Consumidor Final).'); return false; }
    const cli = v.cliente || db.clientes.find((c) => c.nombre === 'CONSUMIDOR FINAL');
    if (cond === 'Cuenta Corriente') {
      if (!cli || cli.nombre === 'CONSUMIDOR FINAL') { toast('Para Cuenta Corriente tenés que seleccionar un cliente.'); return false; }
      if (!cli.ctaHab) { toast('El cliente tiene la cuenta corriente DESHABILITADA.'); return false; }
    }
    const t = calc();
    let numero;
    const minimo = Math.max(db.seq.venta || 0, ...db.ventas.map((x) => x.numero || 0));
    if (typeof NUBE !== 'undefined' && NUBE.activa) {
      try { numero = await nubeSiguienteNumero('venta', minimo); } catch (e) { toast('Sin conexión con el servidor: no se pudo numerar la venta. Probá de nuevo.'); return false; }
    } else numero = minimo + 1;
    db.seq.venta = Math.max(db.seq.venta || 0, numero);
    const comprobante = `NDP [X] 0001-${pad(numero, 8)}`;
    const fecha = q('#avFecha').value || todayISO();
    const entrega = q('#avEntrega').value;
    const venta = { id: newId(), ts: nowISO(), cargadoPor: CONFIG.usuario, vendedor: q('#avVend').value, sucursal: CONFIG.sucursal, caja: CONFIG.cajaSeleccionada, fecha, clienteId: cli ? cli.id : null, cliente: cli ? cli.nombre : 'CONSUMIDOR FINAL', numero, comprobante,
      total: Math.round(t.total * 100) / 100, condicion: cond, saldo: 0, obs: q('#avObs').value.trim(), canal: q('#avCanal').value, entrega,
      items: v.items.map((i) => { const p = i.productoId && findProducto(i.productoId); return { ...i, codigo: p ? p.codInt : '', marca: p ? p.marca : '', costo: p ? (p.costo || 0) : 0 }; }), gravado: t.grav, iva21: t.i21, iva105: t.i105, exento: t.exe, percep: t.perc, recargo: t.recAmt };
    if (cond === 'Cuenta Corriente') { venta.saldo = venta.total; cli.saldo = (cli.saldo || 0) + venta.total; }
    else {
      const ef = cond.startsWith('Contado') ? venta.total : 0;
      db.caja.push({ id: newId(), ts: venta.ts, usuario: CONFIG.usuario, fecha, movimiento: 'Venta', tercero: venta.cliente, comprobante, obs: venta.obs, efectivo: ef, valores: 0, bancos: 0, tarjetas: venta.total - ef, retenc: 0 });
    }
    if (!entrega.includes('No mueve')) {
      venta.items.forEach((it) => {
        const p = it.productoId && findProducto(it.productoId);
        if (!p) return;
        p.stkSuc -= it.cant; p.stkTotal -= it.cant;
        db.stock.push({ id: newId(), fecha, productoId: p.id, producto: p.nombre, tipo: 'Egreso por Venta', cantidad: -it.cant, sucursal: CONFIG.sucursal, comprobante, usuario: CONFIG.usuario });
      });
    }
    db.ventas.push(venta);
    state.sel.ventas = venta.id;
    logAct('Ventas', 'Alta de venta', `${comprobante} · ${venta.cliente} · ${cond} · ${fmtMoney(venta.total)}`);
    saveDB();
    toast(`Venta ${comprobante} guardada · ${fmtMoney(venta.total)}`);
    if (state.mod !== 'inicio') renderGrid(); else renderHome();
    renderNotifications();
    prefs.autoTicket = q('#avPrint').checked; savePrefs();
    if (q('#avPrint').checked) setTimeout(() => openTicket(venta), 50);
    return true;
  }
  function resetForm() {
    v.items = []; v.prod = null; setCliente(db.clientes.find((c) => c.nombre === 'CONSUMIDOR FINAL') || null);
    q('#avNum').value = pad(db.seq.venta + 1, 8); q('#avObs').value = ''; q('#avRecG').value = '0,00';
    drawItems(); q('#avCli').focus(); q('#avCli').select();
  }
  setCliente(v.cliente);
  if (pre.condicion) q('#avPago').value = pre.condicion;
  drawItems();
  setTimeout(() => { q('#avCli').focus(); q('#avCli').select(); }, 50);
}

/* ---------------- Acciones de ventas ---------------- */
function verVenta(v) {
  const rows = (v.items || []).map((i) => `<tr><td class="r">${fmtNum(i.cant)}</td><td>${esc(i.desc)}</td><td class="r">${fmtMoney(i.pu)}</td><td class="r">${fmtMoney(i.sub)}</td></tr>`).join('');
  openModal({ title: v.comprobante, body: `
    <div class="form-grid" style="margin-bottom:10px">
      <div class="fld">Fecha<b style="color:#222;font-size:13px">${fmtDate(v.fecha)}</b></div>
      <div class="fld">Cliente<b style="color:#222;font-size:13px">${esc(v.cliente)}</b></div>
      <div class="fld">Condición<b style="color:#222;font-size:13px">${esc(v.condicion)}</b></div>
      <div class="fld">Saldo<b style="color:#222;font-size:13px">${v.anulada ? 'ANULADA' : v.saldo > 0 ? fmtMoney(v.saldo) : 'Cobrado'}</b></div>
    </div>
    <div class="items-wrap" style="height:auto;max-height:260px"><table class="grid"><thead><tr><th class="r">Cant.</th><th>Descripción</th><th class="r">P.Unitario</th><th class="r">Sub Total</th></tr></thead><tbody>${rows}</tbody>
    <tfoot><tr><td></td><td>Total</td><td></td><td class="r">${fmtMoney(v.total)}</td></tr></tfoot></table></div>
    ${v.obs ? `<p class="muted">Obs.: ${esc(v.obs)}</p>` : ''}`,
    buttons: [{ label: 'Cerrar', cls: 'primary' }] });
}
function anularVenta(v, after) {
  if (!isAdmin()) { toast('Solo el usuario administrativo puede anular ventas.'); return; }
  if (v.anulada) { toast('La venta ya está anulada.'); return; }
  confirmBox(`¿Anular la venta <b>${esc(v.comprobante)}</b> por ${fmtMoney(v.total)}? Se devolverá el stock y se revertirá la caja.`, () => {
    v.anulada = true;
    const cli = findCliente(v.clienteId);
    if (v.saldo > 0 && cli) cli.saldo = Math.max(0, cli.saldo - v.saldo);
    v.saldo = 0;
    db.caja.filter((c) => c.comprobante === v.comprobante && c.movimiento === 'Venta').forEach((c) => {
      db.caja.push({ id: newId(), ts: nowISO(), usuario: CONFIG.usuario, fecha: todayISO(), movimiento: 'Anulación de venta', tercero: v.cliente, comprobante: v.comprobante, obs: 'Anulación de venta', efectivo: -c.efectivo, valores: -c.valores, bancos: -c.bancos, tarjetas: -c.tarjetas, retenc: -c.retenc });
    });
    if (!String(v.entrega || '').includes('No mueve')) (v.items || []).forEach((it) => {
      const p = findProducto(it.productoId); if (!p) return;
      p.stkSuc += it.cant; p.stkTotal += it.cant;
      db.stock.push({ id: newId(), fecha: todayISO(), productoId: p.id, producto: p.nombre, tipo: 'Reingreso por Anulación', cantidad: it.cant, sucursal: CONFIG.sucursal, comprobante: v.comprobante, usuario: CONFIG.usuario });
    });
    logAct('Ventas', 'Anulación de venta', `${v.comprobante} · ${v.cliente} · ${fmtMoney(v.total)}`);
    saveDB(); renderGrid(); toast('Venta anulada'); if (after) after();
  }, 'Anular venta');
}
function pedirImporte(title, max, onOk) {
  openModal({ title, body: `<div class="form-grid"><label class="fld">Importe${max ? ` (máx. ${fmtMoney(max)})` : ''}<input id="impIn" class="num" value="${fmtNum(max || 0)}"></label>
    <label class="fld">Medio<select id="impMed"><option value="efectivo">Efectivo</option><option value="bancos">Transferencia / Bancos</option><option value="tarjetas">Tarjeta</option></select></label></div>`,
    buttons: [{ label: 'Cancelar' }, { label: 'Registrar', cls: 'primary', fn: (ov) => {
      const imp = parseNum($('#impIn', ov).value);
      if (imp <= 0 || (max && imp > max + 0.001)) { toast('Importe inválido.'); return false; }
      onOk(imp, $('#impMed', ov).value);
    } }], onOpen: (ov) => $('#impIn', ov).select() });
}
function cobrarVenta(v) {
  if (v.anulada || !(v.saldo > 0)) { toast('La venta seleccionada no tiene saldo pendiente.'); return; }
  pedirImporte(`Cobro de ${v.comprobante}`, v.saldo, (imp, medio) => {
    v.saldo -= imp; const cli = findCliente(v.clienteId); if (cli) cli.saldo = Math.max(0, cli.saldo - imp);
    const r = { id: newId(), ts: nowISO(), usuario: CONFIG.usuario, fecha: todayISO(), movimiento: 'Cobranza', tercero: v.cliente, comprobante: v.comprobante, obs: 'Cobro cta. cte.', efectivo: 0, valores: 0, bancos: 0, tarjetas: 0, retenc: 0 };
    r[medio] = imp; db.caja.push(r); logAct('Caja', 'Cobro de venta', `${v.comprobante} · ${v.cliente} · ${fmtMoney(imp)} (${medio})`); saveDB(); renderGrid(); toast('Cobro registrado en Caja');
  });
}

/* ---------------- Acciones de clientes ---------------- */
function cobrarCliente(c, imp, medio) {
  c.saldo = Math.max(0, (c.saldo || 0) - imp); let resto = imp;
  db.ventas.filter((v) => v.clienteId === c.id && v.saldo > 0 && !v.anulada).sort((a, b) => a.fecha.localeCompare(b.fecha)).forEach((v) => { const x = Math.min(resto, v.saldo); v.saldo -= x; resto -= x; });
  db.seq.recibo = (db.seq.recibo || 0) + 1;
  const r = { id: newId(), ts: nowISO(), usuario: CONFIG.usuario, fecha: todayISO(), movimiento: 'Cobranza', tercero: c.nombre, comprobante: 'RC 0001-' + pad(db.seq.recibo, 8), obs: 'Cobro a cuenta', efectivo: 0, valores: 0, bancos: 0, tarjetas: 0, retenc: 0 };
  r[medio] = imp; db.caja.push(r); logAct('Caja', 'Recibo de cobro', `${c.nombre} · ${fmtMoney(imp)} (${medio})`); saveDB();
}
function clientesOps() {
  return [
    { label: 'Ver cuenta corriente', fn: () => withSel('clientes', (c) => {
      const vs = db.ventas.filter((v) => v.clienteId === c.id).sort((a, b) => b.fecha.localeCompare(a.fecha));
      openModal({ title: 'Cuenta corriente · ' + c.nombre, body: `<p>Saldo actual: <b>${c.ctaHab ? fmtMoney(c.saldo) : 'DESHABILITADA'}</b></p>
        <div class="items-wrap" style="height:auto;max-height:340px"><table class="grid"><thead><tr><th>Fecha</th><th>Comprobante</th><th>Condición</th><th class="r">Total</th><th class="r">Saldo</th></tr></thead><tbody>
        ${vs.map((v) => `<tr><td>${fmtDate(v.fecha)}</td><td>${esc(v.comprobante)}</td><td>${esc(v.condicion)}</td><td class="r">${fmtMoney(v.total)}</td><td class="r">${v.anulada ? 'Anulada' : v.saldo > 0 ? fmtMoney(v.saldo) : 'Cobrado'}</td></tr>`).join('') || '<tr><td colspan="5" class="muted">Sin movimientos</td></tr>'}
        </tbody></table></div>`, buttons: [{ label: 'Cerrar', cls: 'primary' }], wide: false });
    }) },
    { label: 'Registrar cobro a cuenta', fn: () => withSel('clientes', (c) => {
      if (!c.ctaHab || !(c.saldo > 0)) { toast('El cliente no tiene saldo pendiente.'); return; }
      pedirImporte('Cobro a ' + c.nombre, c.saldo, (imp, medio) => { cobrarCliente(c, imp, medio); renderGrid(); toast('Cobro registrado'); });
    }) },
    { label: 'Habilitar / Deshabilitar cuenta corriente', admin: true, fn: () => withSel('clientes', (c) => { c.ctaHab = !c.ctaHab; logAct('Clientes', c.ctaHab ? 'Habilitó cuenta corriente' : 'Deshabilitó cuenta corriente', c.nombre); saveDB(); renderGrid(); toast(c.ctaHab ? 'Cuenta corriente habilitada' : 'Cuenta corriente deshabilitada'); }) }
  ];
}

/* ---------------- Acciones de productos / stock ---------------- */
function ajusteStock(prod) {
  openModal({ title: 'Ajuste de Stock', body: `<div class="form-grid">
    <label class="fld full">Producto<input id="ajP" list="ajList" value="${prod ? esc(prod.nombre) : ''}" placeholder="Escribí para buscar"><datalist id="ajList">${db.productos.map((p) => `<option value="${esc(p.nombre)}">`).join('')}</datalist></label>
    <label class="fld">Tipo<select id="ajT"><option value="1">Ingreso (+)</option><option value="-1">Egreso (−)</option></select></label>
    <label class="fld">Cantidad<input id="ajC" class="num" value="1,00"></label>
    <label class="fld full">Motivo / Comprobante<input id="ajM" placeholder="Ej.: conteo físico, rotura, compra"></label></div>`,
    buttons: [{ label: 'Cancelar' }, { label: 'Aceptar', cls: 'primary', fn: (ov) => {
      const p = db.productos.find((x) => x.nombre === $('#ajP', ov).value.trim());
      if (!p) { toast('Elegí un producto de la lista.'); return false; }
      const cant = parseNum($('#ajC', ov).value) * parseInt($('#ajT', ov).value, 10);
      if (!cant) { toast('Cantidad inválida.'); return false; }
      p.stkSuc += cant; p.stkTotal += cant; p.actualizado = todayISO();
      db.stock.push({ id: newId(), fecha: todayISO(), productoId: p.id, producto: p.nombre, tipo: 'Ajuste', cantidad: cant, sucursal: CONFIG.sucursal, comprobante: $('#ajM', ov).value.trim() || 'AJUSTE', usuario: CONFIG.usuario });
      logAct('Stock', 'Ajuste de stock', `${p.nombre} · ${cant > 0 ? '+' : ''}${fmtNum(cant)}`);
      saveDB(); render(); toast('Stock actualizado');
    } }] });
}
function verMovimientosProducto(p) {
  state.filters.stock = {}; setModule('stock');
  state.q = p.nombre; $('#searchInput').value = p.nombre; renderGrid();
}
function actualizarPrecios() {
  const rows = getRows();
  openModal({ title: 'Actualizar Precios', body: `<p>Se actualizarán <b>${rows.length}</b> productos (los que se ven con la búsqueda y filtros actuales).</p>
    <div class="form-grid"><label class="fld">Porcentaje de aumento (usá negativo para bajar)<input id="upP" class="num" value="10,00"></label>
    <label class="fld">Redondear a<select id="upR"><option value="1">$ 1</option><option value="10">$ 10</option><option value="100" selected>$ 100</option></select></label></div>`,
    buttons: [{ label: 'Cancelar' }, { label: 'Aplicar', cls: 'primary', fn: (ov) => {
      const pct = parseNum($('#upP', ov).value), rd = parseInt($('#upR', ov).value, 10);
      if (!pct) { toast('Ingresá un porcentaje.'); return false; }
      rows.forEach((p) => { p.precio = Math.max(rd, Math.round(p.precio * (1 + pct / 100) / rd) * rd); p.actualizado = todayISO(); });
      logAct('Productos', 'Actualización de precios', `${rows.length} productos · ${fmtNum(pct)} %`);
      saveDB(); renderGrid(); toast(`Precios actualizados (${fmtNum(pct)} %)`);
    } }] });
}

/* ---------------- Exportar CSV ---------------- */
function exportCSV() {
  const m = MODULES[state.mod]; const rows = getRows();
  const cell = (s) => `"${String(s ?? '').replace(/"/g, '""').trim()}"`;
  const lines = [m.columns.map((c) => cell(c.l)).join(';'), ...rows.map((r) => m.columns.map((c) => cell(c.money ? fmtNum(colValue(c, r)) : colText(c, r))).join(';'))];
  const blob = new Blob(['\ufeff' + lines.join('\r\n')], { type: 'text/csv;charset=utf-8' });
  const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = `${state.mod}_${todayISO()}.csv`; a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}

/* =========================================================
   ESTADÍSTICAS, NOTIFICACIONES, AYUDA, CONFIGURACIÓN
   ========================================================= */
function openStats() {
  const vs = db.ventas.filter((v) => !v.anulada);
  const hoy = todayISO();
  const dias = []; for (let i = 6; i >= 0; i--) { const d = new Date(); d.setDate(d.getDate() - i); dias.push(`${d.getFullYear()}-${pad(d.getMonth() + 1, 2)}-${pad(d.getDate(), 2)}`); }
  const porDia = dias.map((d) => vs.filter((v) => v.fecha === d).reduce((s, v) => s + v.total, 0));
  const max = Math.max(1, ...porDia);
  const prodCount = {}; vs.forEach((v) => (v.items || []).forEach((i) => { prodCount[i.desc] = (prodCount[i.desc] || 0) + i.sub; }));
  const top = Object.entries(prodCount).sort((a, b) => b[1] - a[1]).slice(0, 5);
  const porCond = {}; vs.forEach((v) => porCond[v.condicion] = (porCond[v.condicion] || 0) + v.total);
  const mes = vs.filter((v) => v.fecha.slice(0, 7) === hoy.slice(0, 7));
  const totMes = mes.reduce((s, v) => s + v.total, 0);
  const sem = ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'];
  openModal({ title: 'Estadísticas', wide: true, body: `
    <div class="stats-kpis">
      <div class="kpi"><div class="kl">Ventas hoy</div><div class="kv">${fmtMoney(porDia[6])}</div></div>
      <div class="kpi g"><div class="kl">Ventas del mes (${mes.length})</div><div class="kv">${fmtMoney(totMes)}</div></div>
      <div class="kpi d"><div class="kl">Ticket promedio del mes</div><div class="kv">${fmtMoney(mes.length ? totMes / mes.length : 0)}</div></div>
      <div class="kpi r"><div class="kl">Por cobrar (cta. cte.)</div><div class="kv">${fmtMoney(db.clientes.reduce((s, c) => s + (c.ctaHab ? c.saldo : 0), 0))}</div></div>
    </div>
    <h4 class="sec">Ventas de los últimos 7 días</h4>
    <div class="bars">${porDia.map((x) => `<div class="b"><span class="bv">${x ? fmtMoney(x).replace(',00', '') : ''}</span><div class="bar" style="height:${(x / max) * 100}%"></div></div>`).join('')}</div>
    <div class="bars-l">${dias.map((d) => `<span>${sem[new Date(d + 'T12:00').getDay()]} ${d.slice(8)}</span>`).join('')}</div>
    <div class="form-grid" style="margin-top:8px">
      <div><h4 class="sec">Productos más vendidos ($)</h4><ul class="top-list">${top.map(([n, t]) => `<li><span>${esc(n)}</span><b>${fmtMoney(t)}</b></li>`).join('') || '<li class="muted">Sin datos</li>'}</ul></div>
      <div><h4 class="sec">Ventas por condición</h4><ul class="top-list">${Object.entries(porCond).sort((a, b) => b[1] - a[1]).map(([n, t]) => `<li><span>${esc(n)}</span><b>${fmtMoney(t)}</b></li>`).join('') || '<li class="muted">Sin datos</li>'}</ul></div>
    </div>`, buttons: [{ label: 'Cerrar', cls: 'primary' }] });
}
function getNotifications() {
  const n = [];
  db.productos.filter((p) => p.stkSuc <= 0).forEach((p) => n.push({ c: 'r', t: 'Sin stock', d: p.nombre, go: () => { setModule('productos'); state.q = p.nombre; $('#searchInput').value = p.nombre; renderGrid(); } }));
  db.productos.filter((p) => p.stkSuc > 0 && p.stkSuc <= 3).forEach((p) => n.push({ c: '', t: 'Stock bajo (' + fmtNum(p.stkSuc, 0) + ')', d: p.nombre, go: () => { setModule('productos'); state.q = p.nombre; $('#searchInput').value = p.nombre; renderGrid(); } }));
  db.presupuestos.filter((p) => p.estado === 'Pendiente').slice(0, 5).forEach((p) => n.push({ c: 'g', t: 'Presupuesto pendiente', d: `${p.numero} · ${p.cliente}`, go: () => setModule('presupuestos') }));
  return n;
}
function renderNotifications() {
  const n = getNotifications();
  $('#bellBadge').textContent = n.length > 99 ? '99+' : (n.length || '');
  $('#sideBody').innerHTML = n.map((x, i) => `<div class="notif" data-n="${i}"><div class="nt"><span class="dot ${x.c}"></span>${esc(x.t)}</div><div class="nd">${esc(x.d)}</div></div>`).join('') || '<div class="empty">Sin notificaciones</div>';
  $$('[data-n]', $('#sideBody')).forEach((el) => el.onclick = () => { n[+el.dataset.n].go(); $('#main').classList.remove('side-open'); });
}
function openHelp() {
  openModal({ title: 'Ayuda', body: `
    <p><b>${esc(CONFIG.nombreSistema)}</b> — sistema de gestión comercial. Los datos se guardan en este navegador.</p>
    <ul style="padding-left:18px;line-height:1.7">
      <li>Elegí un módulo en las pestañas de arriba.</li>
      <li><b>Buscar:</b> escribí en el buscador de la barra inferior; filtra en tiempo real.</li>
      <li><b>Ordenar:</b> hacé clic en el título de cualquier columna (de nuevo para invertir).</li>
      <li><b>Seleccionar:</b> un clic en la fila. <b>Editar / ver detalle:</b> doble clic.</li>
      <li><b>+</b> crea un registro nuevo. En Ventas abre la ventana <i>Alta Venta</i>.</li>
      <li>En Alta Venta: buscá el producto, Enter para elegirlo, Enter de nuevo para <i>Añadir</i>.</li>
      <li><b>AA</b> cambia el tamaño de la letra de las tablas.</li>
      <li>El botón celeste de arriba al centro abre las <b>estadísticas</b>; la pestañita de la derecha, las <b>notificaciones</b>.</li>
    </ul>`, buttons: [{ label: 'Entendido', cls: 'primary' }] });
}
function openConfig() {
  const size = (() => { try { return (new Blob([localStorage.getItem(CONFIG.storageKey) || ''])).size; } catch (e) { return 0; } })();
  openModal({ title: 'Configuración', body: `
    <p>Los datos se guardan en el <b>almacenamiento local de este navegador</b> (${fmtNum(size / 1024, 1)} KB usados). Si usás otra computadora o borrás los datos del navegador, no se verán. Para pasarlos de una PC a otra usá Exportar / Importar.</p>
    <div style="display:flex;flex-wrap:wrap;gap:8px;margin:14px 0">
      <button class="btn green" id="cfgEmpresa">Datos de la empresa y ticket</button>
      <button class="btn green" id="cfgUsers">Usuarios y contraseñas</button>
      <button class="btn green" id="cfgAp">Apariencia e inicio de sesión</button>
      <button class="btn primary" id="cfgSample">Cargar datos de ejemplo</button>
      <button class="btn" id="cfgExport">Exportar respaldo (.json)</button>
      <button class="btn" id="cfgImport">Importar respaldo</button>
      <button class="btn danger" id="cfgClear" style="margin-right:0">Borrar todo</button>
      <input type="file" id="cfgFile" accept=".json,application/json" class="hidden">
    </div>
    <p class="muted">Registros: ${db.clientes.length} clientes · ${db.productos.length} productos · ${db.ventas.length} ventas · ${db.caja.length} movimientos de caja.</p>`,
    buttons: [{ label: 'Cerrar', cls: 'primary' }],
    onOpen: (ov, close) => {
      const keep = () => ({ usuarios: db.usuarios, config: db.config });
      $('#cfgEmpresa', ov).onclick = () => { close(); openEmpresa(); };
      $('#cfgUsers', ov).onclick = () => { close(); openUsuarios(); };
      $('#cfgAp', ov).onclick = () => { close(); openApariencia(); };
      $('#cfgSample', ov).onclick = () => confirmBox('Se reemplazarán todos los datos actuales por los datos de ejemplo (se conservan usuarios y datos de la empresa). ¿Continuar?', () => { const k = keep(); db = Object.assign(generateSampleData(), k); ensureDB(); saveDB(); close(); setModule(state.mod); toast('Datos de ejemplo cargados'); });
      $('#cfgClear', ov).onclick = () => confirmBox('Se borrarán <b>todos</b> los datos (clientes, productos, ventas, caja...). Esta acción no se puede deshacer. ¿Continuar?', () => { const k = keep(); db = Object.assign(emptyDB(), k); ensureDB(); saveDB(); close(); setModule(state.mod); toast('Datos borrados'); }, 'Borrar todo');
      $('#cfgExport', ov).onclick = () => { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([JSON.stringify(db)], { type: 'application/json' })); a.download = `respaldo_${CONFIG.nombreSistema}_${todayISO()}.json`; a.click(); };
      $('#cfgImport', ov).onclick = () => $('#cfgFile', ov).click();
      $('#cfgFile', ov).onchange = (e) => {
        const file = e.target.files[0]; if (!file) return;
        file.text().then((txt) => { const d = JSON.parse(txt); if (!d.clientes || !d.productos) throw new Error(); db = d; ensureDB(); Object.assign(CONFIG, db.config); applyBranding(); saveDB(); close(); setModule(state.mod); toast('Respaldo importado'); })
          .catch(() => toast('El archivo no es un respaldo válido.'));
      };
    } });
}
/* =========================================================
   INICIALIZACIÓN
   ========================================================= */
function applyBranding() {
  document.title = `${CONFIG.nombreSistema} - ${CONFIG.empresa}`;
  $('#brandCompany').textContent = CONFIG.empresa;
  $('#brandSub').innerHTML = marcaHTML();
  $('#userName').textContent = CONFIG.usuario;
  $('#userBranch').textContent = CONFIG.sucursal;
}
function applyFontSize() {
  const sizes = [12, 14, 16];
  document.documentElement.style.setProperty('--fs', sizes[prefs.fs || 0] + 'px');
}
function init() {
  const enNube = typeof nubeConfigurada === 'function' && nubeConfigurada();
  if (enNube) { db = emptyDB(); ensureDB(); } else loadDB();
  applyBranding();
  hydrateIcons();
  applyFontSize();

  $$('.tab').forEach((t) => t.onclick = (e) => { e.preventDefault(); setModule(t.dataset.mod); });
  $('#menuToggle').onclick = (e) => { e.stopPropagation(); $('#tabs').classList.toggle('open'); };
  $('#userBtn').onclick = (e) => { e.stopPropagation(); $('#userMenu').classList.toggle('open'); };
  $$('#userMenu a').forEach((a) => a.onclick = (e) => {
    e.stopPropagation(); $('#userMenu').classList.remove('open');
    ({ empresa: openEmpresa, config: () => isAdmin() ? openConfig() : toast('Solo el usuario administrativo accede a la configuración.'), usuarios: () => isAdmin() ? openUsuarios() : toast('Solo el usuario administrativo.'), apariencia: () => openApariencia(),
      facturacion: () => toast('Facturación electrónica: no disponible en esta versión estática.'),
      logout: () => confirmBox('¿Cerrar sesión?', () => logout()) })[a.dataset.act]();
  });
  document.addEventListener('click', () => { $('#userMenu').classList.remove('open'); $('#tabs').classList.remove('open'); });
  $('#statsBtn').onclick = openStats;
  const toggleSide = () => $('#main').classList.toggle('side-open');
  $('#sideTab').onclick = toggleSide; $('#sideClose').onclick = toggleSide;
  $('#bellBtn').onclick = (e) => { e.stopPropagation(); toggleSide(); };
  $('#pgPrev').onclick = () => { if (state.mod !== 'inicio' && state.page > 1) { state.page--; renderGrid(); $('#tscroll').scrollTop = 0; } };
  $('#pgNext').onclick = () => { if (state.mod !== 'inicio') { state.page++; renderGrid(); $('#tscroll').scrollTop = 0; } };
  $('#gearBtn').onclick = () => isAdmin() ? openConfig() : toast('Solo el usuario administrativo accede a la configuración.');
  $('#aaBtn').onclick = () => { prefs.fs = ((prefs.fs || 0) + 1) % 3; savePrefs(); applyFontSize(); toast('Tamaño de texto: ' + ['pequeño', 'mediano', 'grande'][prefs.fs]); };
  $('#supportBtn').onclick = () => openModal({ title: 'Soporte', body: '<p>¿Necesitás ayuda con el sistema?</p><p>Comunicate con el administrador del sistema de tu empresa.</p><p class="muted">Podés personalizar este mensaje en la función de soporte de <code>js/app.js</code>.</p>', buttons: [{ label: 'Cerrar', cls: 'primary' }] });
  $('#helpBtn').onclick = openHelp;
  window.addEventListener('hashchange', () => { const m = location.hash.slice(1); if (m && m !== state.mod) setModule(m); });

  if (enNube) nubeIniciar(); else startSession();
}
document.addEventListener('DOMContentLoaded', init);

/* =========================================================
   CAJA: período, recibos, pagos, operaciones y CIERRE DIARIO
   ========================================================= */
const MEDIOS = [['efectivo', 'Efectivo'], ['valores', 'Valores'], ['bancos', 'Bancos'], ['debito', 'T. Débito'], ['credito', 'T. Crédito']];
const movVacio = () => ({ efectivo: 0, valores: 0, bancos: 0, debito: 0, credito: 0 });
// Medio de caja según la condición de venta
function movVenta(cond, total) {
  const m = movVacio();
  if (cond === 'Tarjeta Débito') m.debito = total;
  else if (cond === 'Tarjeta Crédito') m.credito = total;
  else m.efectivo = total; // Contado Efectivo / Contado Mixto
  return m;
}
// Pasa los datos viejos (columna "tarjetas" y "retenc") al formato nuevo
function migrarCaja() {
  let cambios = 0;
  const condDe = {}; (db.ventas || []).forEach((v) => { condDe[v.comprobante] = v.condicion; });
  (db.caja || []).forEach((r) => {
    if ('tarjetas' in r || 'retenc' in r || !('debito' in r)) {
      const t = r.tarjetas || 0, re = r.retenc || 0;
      r.debito = r.debito || 0; r.credito = r.credito || 0;
      if (t) { if (condDe[r.comprobante] === 'Tarjeta Débito') r.debito += t; else r.credito += t; }
      if (re) r.valores = (r.valores || 0) + re;
      delete r.tarjetas; delete r.retenc; cambios++;
    }
  });
  const fix = (o) => { if (!o) return; if ('tarjetas' in o || 'retenc' in o) { o.debito = o.debito || 0; o.credito = (o.credito || 0) + (o.tarjetas || 0); o.valores = (o.valores || 0) + (o.retenc || 0); delete o.tarjetas; delete o.retenc; } };
  (db.cierres || []).forEach((c) => { fix(c.saldosIniciales); fix(c.saldosAlCierre); fix(c.saldosFinales); if (c.resumen) fix(c.resumen.mov);
    if (c.reset && 'tarjetas' in c.reset) { c.reset.debito = c.reset.credito = c.reset.tarjetas; delete c.reset.tarjetas; delete c.reset.retenc; } });
  return cambios;
}
const movTs = (r) => r.ts || `${r.fecha}T00:00:00`;
const movTotal = (r) => MEDIOS.reduce((s, [k]) => s + (r[k] || 0), 0);
function ultimoCierre() { return db.cierres.length ? db.cierres.reduce((a, b) => (a.ts > b.ts ? a : b)) : null; }
function saldosCaja(hastaTs) {
  const t = movVacio();
  db.caja.forEach((r) => { if (!hastaTs || movTs(r) <= hastaTs) MEDIOS.forEach(([k]) => { t[k] += r[k] || 0; }); });
  t.total = MEDIOS.reduce((s, [k]) => s + t[k], 0);
  return t;
}
const CAJA_PERIODOS = ['Actual', 'Hoy', 'Últimos 7 días', 'Este mes', 'Todo'];
function cajaPeriodoTest(r) {
  const p = prefs.cajaPeriodo || 'Actual';
  if (p === 'Actual') { const u = ultimoCierre(); return !u || movTs(r) > u.ts; }
  if (p === 'Hoy') return r.fecha === todayISO();
  if (p === 'Últimos 7 días') return daysBetween(r.fecha) <= 7;
  if (p === 'Este mes') return r.fecha.slice(0, 7) === todayISO().slice(0, 7);
  return true;
}

function cajaButtons() {
  return [
    { type: 'select', title: 'Período: "Actual" muestra los movimientos desde el último cierre', options: CAJA_PERIODOS, value: () => prefs.cajaPeriodo || 'Actual',
      onChange: (v) => { prefs.cajaPeriodo = v; savePrefs(); state.page = 1; renderGrid(); } },
    { label: 'Recibo', fn: () => reciboCliente() },
    { label: 'Pago', fn: () => movCaja({ titulo: 'Pago a proveedor', movimiento: 'Pago a proveedor', signo: -1, tercero: 'Proveedor', comprobante: 'Comprobante (factura del proveedor)' }) },
    { label: 'Operaciones', menuTitle: 'Operaciones', menu: () => [
      { label: 'Cierre de Caja (diario)', fn: () => openCierreCaja() },
      { label: 'Listado de Cierres de Caja', fn: () => listadoCierres() },
      { label: 'Emitir Transferencias Internas', admin: true, fn: () => movCaja({ titulo: 'Emitir transferencia interna', movimiento: 'Transferencia interna (emitida)', signo: -1, tercero: 'Caja / sucursal destino' }) },
      { label: 'Recibir Transferencias Internas', admin: true, fn: () => movCaja({ titulo: 'Recibir transferencia interna', movimiento: 'Transferencia interna (recibida)', signo: 1, tercero: 'Caja / sucursal origen' }) },
      { label: 'Ajustes de Caja', admin: true, fn: () => movCaja({ titulo: 'Ajuste de caja', movimiento: 'Ajuste de caja', signo: 0, tercero: 'Motivo' }) },
      { label: 'Aportes de Socios', admin: true, fn: () => movCaja({ titulo: 'Aporte de socio', movimiento: 'Aporte de socio', signo: 1, tercero: 'Socio' }) },
      { label: 'Fondo a Rendir', admin: true, fn: () => movCaja({ titulo: 'Fondo a rendir', movimiento: 'Fondo a rendir', signo: -1, tercero: 'Responsable' }) },
      { label: 'Adelantos de Sueldo', admin: true, fn: () => movCaja({ titulo: 'Adelanto de sueldo', movimiento: 'Adelanto de sueldo', signo: -1, tercero: 'Empleado' }) },
      { label: 'Sueldos', admin: true, fn: () => movCaja({ titulo: 'Pago de sueldo', movimiento: 'Sueldo', signo: -1, tercero: 'Empleado' }) },
      { label: 'Gastos varios (luz, limpieza, etc.)', fn: () => movCaja({ titulo: 'Gasto', movimiento: 'Gasto', signo: -1, tercero: 'Concepto / proveedor' }) }
    ] },
    { label: 'Valores', fn: () => resumenMedio('valores', 'Valores (cheques / e-cheq)') },
    { label: 'Tarjetas', menuTitle: 'Tarjetas', menu: () => [
      { label: 'Tarjeta de débito', fn: () => resumenMedio('debito', 'Tarjeta de débito') },
      { label: 'Tarjeta de crédito', fn: () => resumenMedio('credito', 'Tarjeta de crédito') }] }
  ];
}

/* ---------------- Movimiento genérico ---------------- */
function movCaja({ titulo, movimiento, signo, tercero, comprobante = 'Comprobante' }) {
  const medios = MEDIOS.map(([k, l]) => `<option value="${k}">${l}</option>`).join('');
  openModal({ title: titulo, headIcons: false, body: `<div class="form-grid">
    <label class="fld">Fecha<input type="date" id="mcF" value="${todayISO()}"></label>
    ${signo === 0 ? '<label class="fld">Tipo<select id="mcS"><option value="1">Ingreso (+)</option><option value="-1">Egreso (−)</option></select></label>' : `<div class="fld">Tipo<b style="color:${signo > 0 ? '#4F7300' : '#B3261E'};font-size:14px;height:30px;display:flex;align-items:center">${signo > 0 ? 'Ingreso a caja' : 'Egreso de caja'}</b></div>`}
    <label class="fld">${esc(tercero)}<input id="mcT"></label>
    <label class="fld">${esc(comprobante)}<input id="mcC"></label>
    <label class="fld">Medio<select id="mcM">${medios}</select></label>
    <label class="fld">Importe<input id="mcI" class="num" value="0,00" inputmode="decimal"></label>
    <label class="fld full">Observaciones<input id="mcO"></label></div>
    <p class="muted">Saldo actual en caja: ${fmtMoney(saldosCaja().total)} · Efectivo: ${fmtMoney(saldosCaja().efectivo)}</p>`,
    buttons: [{ label: 'Cancelar' }, { label: 'Registrar', cls: 'primary', fn: (ov) => {
      const imp = parseNum($('#mcI', ov).value);
      if (imp <= 0) { toast('Ingresá un importe mayor a 0.'); $('#mcI', ov).select(); return false; }
      const s = signo === 0 ? parseInt($('#mcS', ov).value, 10) : signo;
      const medio = $('#mcM', ov).value;
      if (s < 0 && medio === 'efectivo' && imp > saldosCaja().efectivo + 0.001) {
        if (!window.confirm(`El efectivo en caja es ${fmtMoney(saldosCaja().efectivo)} y estás sacando ${fmtMoney(imp)}. ¿Registrar igual?`)) return false;
      }
      const r = { id: newId(), ts: nowISO(), usuario: CONFIG.usuario, fecha: $('#mcF', ov).value || todayISO(), movimiento: s < 0 && signo === 0 ? 'Ajuste de caja (−)' : movimiento,
        tercero: $('#mcT', ov).value.trim().toUpperCase(), comprobante: $('#mcC', ov).value.trim(), obs: $('#mcO', ov).value.trim(), efectivo: 0, valores: 0, bancos: 0, debito: 0, credito: 0 };
      r[medio] = s * imp;
      db.caja.push(r); logAct('Caja', movimiento, `${r.tercero || '-'} · ${fmtMoney(s * imp)} (${medio})${r.obs ? ' · ' + r.obs : ''}`); saveDB(); renderGrid(); toast(`${titulo}: ${fmtMoney(s * imp)} registrado`);
    } }],
    onOpen: (ov) => $('#mcT', ov).focus() });
}

/* ---------------- Recibo (cobro a cliente) ---------------- */
function reciboCliente() {
  const deudores = db.clientes.filter((c) => c.ctaHab && c.saldo > 0).sort((a, b) => a.nombre.localeCompare(b.nombre));
  if (!deudores.length) { toast('No hay clientes con saldo en cuenta corriente.'); return; }
  openModal({ title: 'Recibo de cobro', body: `<div class="form-grid">
    <label class="fld full">Cliente<select id="rcC">${deudores.map((c) => `<option value="${c.id}">${esc(c.nombre)} — debe ${fmtMoney(c.saldo)}</option>`).join('')}</select></label>
    <label class="fld">Importe<input id="rcI" class="num" value="${fmtNum(deudores[0].saldo)}"></label>
    <label class="fld">Medio<select id="rcM"><option value="efectivo">Efectivo</option><option value="bancos">Transferencia / Bancos</option><option value="debito">Tarjeta de débito</option><option value="credito">Tarjeta de crédito</option><option value="valores">Cheque / Valores</option></select></label></div>`,
    buttons: [{ label: 'Cancelar' }, { label: 'Registrar cobro', cls: 'primary', fn: (ov) => {
      const c = findCliente($('#rcC', ov).value); const imp = parseNum($('#rcI', ov).value);
      if (!c || imp <= 0 || imp > c.saldo + 0.001) { toast('Importe inválido (no puede superar la deuda).'); return false; }
      cobrarCliente(c, imp, $('#rcM', ov).value); renderGrid(); toast(`Cobro de ${fmtMoney(imp)} registrado`);
    } }],
    onOpen: (ov) => { $('#rcC', ov).onchange = (e) => { $('#rcI', ov).value = fmtNum(findCliente(e.target.value).saldo); }; } });
}

/* ---------------- Resumen por medio ---------------- */
function resumenMedio(medio, titulo) {
  const u = ultimoCierre();
  const rows = db.caja.filter((r) => r[medio] && (!u || movTs(r) > u.ts)).sort((a, b) => movTs(b).localeCompare(movTs(a)));
  const tot = rows.reduce((s, r) => s + r[medio], 0);
  const cond = (r) => { const v = db.ventas.find((x) => x.comprobante === r.comprobante); return v ? v.condicion : r.movimiento; };
  const grupos = {}; rows.forEach((r) => { const k = cond(r); grupos[k] = (grupos[k] || 0) + r[medio]; });
  openModal({ title: titulo + ' · desde el último cierre', body: `
    <ul class="top-list">${Object.entries(grupos).map(([k, t]) => `<li><span>${esc(k)}</span><b>${fmtMoney(t)}</b></li>`).join('') || '<li class="muted">Sin movimientos</li>'}
    <li><span><b>TOTAL</b></span><b>${fmtMoney(tot)}</b></li></ul>
    <div class="items-wrap" style="height:auto;max-height:280px;margin-top:10px"><table class="grid"><thead><tr><th>Fecha</th><th>Movimiento</th><th>Cliente / Proveedor</th><th>Comprobante</th><th class="r">Importe</th></tr></thead><tbody>
    ${rows.map((r) => `<tr><td>${fmtDate(r.fecha)}</td><td>${esc(cond(r))}</td><td>${esc(r.tercero)}</td><td>${esc(r.comprobante)}</td><td class="r">${fmtMoney(r[medio])}</td></tr>`).join('')}
    </tbody></table></div>`, buttons: [{ label: 'Cerrar', cls: 'primary' }] });
}

/* ---------------- CIERRE DE CAJA ---------------- */
function resumenPeriodo(desdeTs, hastaTs) {
  const movs = db.caja.filter((r) => (!desdeTs || movTs(r) > desdeTs) && movTs(r) <= hastaTs);
  const ventas = db.ventas.filter((v) => !v.anulada && (!desdeTs || (v.ts || v.fecha + 'T00:00:00') > desdeTs) && (v.ts || v.fecha + 'T00:00:00') <= hastaTs);
  const porCond = {}; ventas.forEach((v) => { porCond[v.condicion] = porCond[v.condicion] || { n: 0, t: 0 }; porCond[v.condicion].n++; porCond[v.condicion].t += v.total; });
  const porMov = {}; movs.forEach((r) => { porMov[r.movimiento] = (porMov[r.movimiento] || 0) + movTotal(r); });
  const porVend = {}; ventas.forEach((v) => { const k = v.vendedor || v.cargadoPor || '-'; porVend[k] = (porVend[k] || 0) + v.total; });
  const mov = movVacio();
  movs.forEach((r) => MEDIOS.forEach(([k]) => { mov[k] += r[k] || 0; }));
  return { cantVentas: ventas.length, totalVentas: ventas.reduce((s, v) => s + v.total, 0), porCond, porMov, porVend, mov, cantMovs: movs.length,
    ingresos: movs.reduce((s, r) => s + Math.max(0, movTotal(r)), 0), egresos: movs.reduce((s, r) => s + Math.min(0, movTotal(r)), 0) };
}

function openCierreCaja() {
  const ult = ultimoCierre();
  const now = nowISO();
  const actual = saldosCaja();
  const prev = ult ? ult.saldosFinales : { ...movVacio(), total: 0 };
  const res = resumenPeriodo(ult && ult.ts, now);
  const fila = (o, id) => MEDIOS.map(([k, l]) => `<label class="fld">${l}<input class="num" readonly value="${fmtNum(o[k] || 0)}" ${id ? `id="${id}_${k}"` : ''}></label>`).join('') + `<label class="fld">Total<input class="num" readonly value="${fmtNum(o.total || 0)}"></label>`;
  const radios = MEDIOS.map(([k, l]) => {
    const def = k === 'efectivo' ? 'no' : 'si';
    return `<div class="fld">${l}<div class="radios"><label><input type="radio" name="rz_${k}" value="si" ${def === 'si' ? 'checked' : ''}> Si</label><label><input type="radio" name="rz_${k}" value="no" ${def === 'no' ? 'checked' : ''}> No</label></div></div>`;
  }).join('') + '<div class="fld">Total<div class="radios"><label><input type="radio" name="rz_all" value="si"> Si</label><label><input type="radio" name="rz_all" value="no" checked> No</label></div></div>';

  const { ov } = openModal({ title: `Cierre de ${CONFIG.cajaSeleccionada.split('::')[0].trim()}`, cls: 'cierre-modal', body: `
    <div class="cierre-top">
      <div class="cierre-title">Cierre de Caja en Pesos ($) al</div>
      <label class="fld">Fecha<input type="date" id="ciF" value="${now.slice(0, 10)}"></label>
      <label class="fld">Hora<input type="time" id="ciH" step="1" value="${now.slice(11, 19)}"></label>
    </div>
    <h4 class="sec">Último Cierre ${ult ? `<small class="muted">(${fmtDateTime(ult.ts)} por ${esc(ult.usuario)})</small>` : '<small class="muted">(no hay cierres anteriores)</small>'}</h4>
    <div class="cierre-grid">${fila(prev)}</div>
    <h4 class="sec">Saldos Actuales</h4>
    <div class="cierre-grid">${fila(actual)}</div>
    <h4 class="sec">Poner Saldo a 0 <small class="muted">(retira el saldo de la caja al cerrar; lo que quede en "No" pasa como saldo inicial al día siguiente)</small></h4>
    <div class="cierre-grid">${radios}</div>
    <h4 class="sec">Resumen del período</h4>
    <div class="cierre-res">
      <div><small>Ventas</small><b>${res.cantVentas}</b></div>
      <div><small>Total vendido</small><b>${fmtMoney(res.totalVentas)}</b></div>
      <div><small>Ingresos a caja</small><b>${fmtMoney(res.ingresos)}</b></div>
      <div><small>Egresos de caja</small><b>${fmtMoney(res.egresos)}</b></div>
    </div>
    <label class="fld" style="margin-top:10px">Efectivo contado (opcional, para controlar diferencias)<input id="ciCont" class="num" placeholder="${fmtNum(actual.efectivo)}" inputmode="decimal"></label>
    <div id="ciDif" class="muted"></div>
    <label class="fld" style="margin-top:8px">Observaciones<input id="ciObs"></label>`,
    buttons: [{ label: 'Cancelar' }, { label: 'Aceptar', cls: 'primary', fn: (o) => confirmarCierre(o, ult, prev) }] });
  $$('input[name="rz_all"]', ov).forEach((r) => r.onchange = () => { MEDIOS.forEach(([k]) => { $(`input[name="rz_${k}"][value="${r.value}"]`, ov).checked = true; }); });
  $('#ciCont', ov).oninput = () => {
    const c = $('#ciCont', ov).value.trim(); if (!c) { $('#ciDif', ov).textContent = ''; return; }
    const d = parseNum(c) - actual.efectivo;
    $('#ciDif', ov).innerHTML = Math.abs(d) < 0.005 ? '<b style="color:#4F7300">El efectivo coincide ✔</b>' : `<b style="color:#B3261E">Diferencia: ${fmtMoney(d)} (${d > 0 ? 'sobrante' : 'faltante'})</b>`;
  };
}
function confirmarCierre(ov, ult, prev) {
  const fecha = $('#ciF', ov).value || todayISO();
  const hora = $('#ciH', ov).value || '00:00:00';
  const ts = `${fecha}T${hora.length === 5 ? hora + ':00' : hora}`;
  if (ult && ts <= ult.ts) { toast('La fecha y hora del cierre tiene que ser posterior al último cierre.'); return false; }
  const saldos = saldosCaja(ts);
  const res = resumenPeriodo(ult && ult.ts, ts);
  const reset = {}; MEDIOS.forEach(([k]) => { reset[k] = $(`input[name="rz_${k}"]:checked`, ov).value === 'si'; });
  const contado = $('#ciCont', ov).value.trim() ? parseNum($('#ciCont', ov).value) : null;
  // Movimiento de cierre que pone a 0 los medios elegidos
  const mov = { id: newId(), ts, usuario: CONFIG.usuario, fecha, movimiento: 'Cierre de Caja', tercero: '', comprobante: 'CIERRE ' + pad(db.cierres.length + 1, 6), obs: 'Saldo puesto a 0 / retiro', efectivo: 0, valores: 0, bancos: 0, debito: 0, credito: 0 };
  let any = false;
  MEDIOS.forEach(([k]) => { if (reset[k] && Math.abs(saldos[k]) > 0.004) { mov[k] = -saldos[k]; any = true; } });
  if (any) db.caja.push(mov);
  const finales = saldosCaja(ts);
  const cierre = { id: newId(), numero: db.cierres.length + 1, ts, fecha, hora, usuario: CONFIG.usuario, caja: CONFIG.cajaSeleccionada, sucursal: CONFIG.sucursal,
    desde: ult ? ult.ts : null, saldosIniciales: prev, saldosAlCierre: saldos, reset, saldosFinales: finales, resumen: res, contado,
    diferencia: contado == null ? null : contado - saldos.efectivo, obs: $('#ciObs', ov).value.trim() };
  db.cierres.push(cierre);
  logAct('Caja', 'Cierre de caja', `N° ${cierre.numero} · Total al cierre ${fmtMoney(saldos.total)} · Ventas ${res.cantVentas} por ${fmtMoney(res.totalVentas)}${cierre.diferencia != null ? ' · Diferencia efectivo ' + fmtMoney(cierre.diferencia) : ''}`);
  saveDB();
  prefs.cajaPeriodo = 'Actual'; savePrefs();
  renderBottomBar(); renderGrid();
  toast(`Cierre de caja N° ${cierre.numero} realizado`);
  setTimeout(() => verCierre(cierre), 50);
}

function listadoCierres() {
  const rows = db.cierres.slice().sort((a, b) => b.ts.localeCompare(a.ts));
  const { ov } = openModal({ title: 'Listado de Cierres de Caja', cls: 'wide', body: `
    <div class="items-wrap" style="height:auto;max-height:420px"><table class="grid"><thead><tr><th>N°</th><th>Fecha / Hora</th><th>Usuario</th><th class="r">Ventas</th><th class="r">Total vendido</th><th class="r">Efectivo</th><th class="r">T. Débito</th><th class="r">T. Crédito</th><th class="r">Bancos</th><th class="r">Total caja</th><th class="r">Diferencia</th><th></th></tr></thead><tbody>
    ${rows.map((c) => `<tr><td>${c.numero}</td><td>${fmtDateTime(c.ts)}</td><td>${esc(c.usuario)}</td><td class="r">${c.resumen.cantVentas}</td><td class="r">${fmtMoney(c.resumen.totalVentas)}</td>
      <td class="r">${fmtMoney(c.saldosAlCierre.efectivo)}</td><td class="r">${fmtMoney(c.saldosAlCierre.debito || 0)}</td><td class="r">${fmtMoney(c.saldosAlCierre.credito || 0)}</td><td class="r">${fmtMoney(c.saldosAlCierre.bancos)}</td><td class="r">${fmtMoney(c.saldosAlCierre.total)}</td>
      <td class="r">${c.diferencia == null ? '-' : fmtMoney(c.diferencia)}</td><td class="c"><button class="btn" data-vc="${c.id}">Ver / Imprimir</button></td></tr>`).join('') || '<tr><td colspan="12" class="muted" style="text-align:center">Todavía no hay cierres. Usá Operaciones → Cierre de Caja.</td></tr>'}
    </tbody></table></div>`, buttons: [{ label: 'Cerrar', cls: 'primary' }] });
  $$('[data-vc]', ov).forEach((b) => b.onclick = () => verCierre(db.cierres.find((c) => c.id === b.dataset.vc)));
}

function cierreHTML(c) {
  const r = c.resumen;
  const fila = (l, v, b) => `<div class="tk-row${b ? ' tk-b' : ''}"><span>${l}</span><span>${v}</span></div>`;
  const medios = (o) => MEDIOS.map(([k, l]) => fila(l, fmtNum(o[k] || 0))).join('') + fila('TOTAL', fmtNum(o.total || 0), true);
  return `<div class="tk">
    <div class="tk-brand">${esc(CONFIG.empresa)}<small>CIERRE DE CAJA</small></div><hr>
    <div class="tk-c">${esc(c.caja.split('::')[0].trim())}<br>Sucursal ${esc(c.sucursal)}</div>
    <div class="tk-c tk-b">Cierre N° ${c.numero} - ${fmtDateTime(c.ts)}</div>
    <div class="tk-c tk-small">Desde: ${c.desde ? fmtDateTime(c.desde) : 'inicio'} · Usuario: ${esc(c.usuario)}</div><hr>
    <div class="tk-b">VENTAS (${r.cantVentas})</div>
    ${Object.entries(r.porCond).map(([k, v]) => fila(`${k} (${v.n})`, fmtNum(v.t))).join('') || '<div class="tk-small">Sin ventas</div>'}
    ${fila('TOTAL VENDIDO', fmtNum(r.totalVentas), true)}<hr>
    <div class="tk-b">POR VENDEDOR</div>
    ${Object.entries(r.porVend).map(([k, v]) => fila(esc(k), fmtNum(v))).join('') || '<div class="tk-small">-</div>'}<hr>
    <div class="tk-b">MOVIMIENTOS DE CAJA (${r.cantMovs})</div>
    ${Object.entries(r.porMov).map(([k, v]) => fila(esc(k), fmtNum(v))).join('') || '<div class="tk-small">-</div>'}
    ${fila('Ingresos', fmtNum(r.ingresos))}${fila('Egresos', fmtNum(r.egresos))}<hr>
    <div class="tk-b">SALDO INICIAL</div>${medios(c.saldosIniciales)}<hr>
    <div class="tk-b">SALDO AL CIERRE</div>${medios(c.saldosAlCierre)}<hr>
    <div class="tk-b">PUESTO A 0 (RETIRADO)</div>
    ${MEDIOS.filter(([k]) => c.reset[k]).map(([k, l]) => fila(l, fmtNum(c.saldosAlCierre[k]))).join('') || '<div class="tk-small">Nada</div>'}<hr>
    <div class="tk-b">QUEDA EN CAJA</div>${medios(c.saldosFinales)}
    ${c.contado != null ? `<hr>${fila('Efectivo contado', fmtNum(c.contado))}${fila('Diferencia', fmtNum(c.diferencia), true)}` : ''}
    ${c.obs ? `<hr><div class="tk-small">OBS: ${esc(c.obs)}</div>` : ''}
    <br><br><div class="tk-c tk-small">______________________<br>Firma ${esc(c.usuario)}</div>
  </div>`;
}
function verCierre(c) {
  const ancho = prefs.ticketAncho || '80';
  openModal({ title: `Cierre de Caja N° ${c.numero}`, cls: 'tk-modal', body: `<div class="tk-preview"><style>${TICKET_CSS.replace(/@page[^}]*}/, '')}</style><div style="--w:${ancho === '58' ? '50mm' : '72mm'}">${cierreHTML(c)}</div></div>`,
    buttons: [{ label: 'Cerrar' }, { label: 'Imprimir', cls: 'primary', fn: () => { printDoc(cierreHTML(c), 'Cierre de caja ' + c.numero, ancho === '58' ? '50mm' : '72mm', ancho === '58' ? '58mm' : '80mm'); return false; } }] });
}

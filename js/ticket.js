/* =========================================================
   DETALLE DE VENTA  +  TICKET / VALE DE CAMBIO / IMPRESIÓN
   ========================================================= */
function fmtDateTime(ts) { if (!ts) return ''; return `${fmtDate(ts)} ${ts.length > 10 ? ts.slice(11, 19) : ''}`.trim(); }

function openDetalleVenta(v) {
  const order = getRowsFor('ventas');
  const cli = findCliente(v.clienteId);
  const admin = isAdmin();
  const unidades = (v.items || []).reduce((s, i) => s + i.cant, 0);
  const entregado = !String(v.entrega || '').includes('No mueve') || v.entregado;
  const row = (l, val) => `<div class="dv-row"><span>${l}</span><span>${val}</span></div>`;
  const items = (v.items || []).map((i) => `<tr>
      <td class="r">${fmtNum(i.cant)}</td>
      <td><span class="dv-link">${i.marca ? `[${esc(i.marca)}] ` : ''}${i.codigo ? `[${esc(i.codigo)}] ` : ''}${esc(i.desc)}</span></td>
      <td>${esc(i.codigo || '')}</td><td class="r">${i.iva ? fmtNum(i.iva) + '%' : 'Exento'}</td>
      <td class="r">${fmtNum(i.rec || 0)} %</td><td class="r">${fmtMoney(i.pu)}</td><td class="r">${fmtMoney(i.sub)}</td></tr>`).join('');
  const recPct = v.recargo && v.total ? null : null;
  const costoTot = (v.items || []).reduce((s, i) => s + (i.costo || 0) * i.cant, 0);
  const netoVenta = (v.gravado != null ? v.gravado + (v.exento || 0) : v.total / 1.21);
  const tabs = [['gen', 'General'], ['ent', 'Entregas'], ['info', '+ Info']].concat(admin ? [['cos', 'Costos']] : []);
  const body = `
  <div class="tabs2">${tabs.map(([k, l], i) => `<button class="${i ? '' : 'on'}" data-t="${k}">${l}</button>`).join('')}</div>
  <div data-p="gen" class="dv">
    ${v.anulada ? '<div class="dv-anulada">VENTA ANULADA</div>' : ''}
    ${row('Cliente', `<span class="dv-link">${esc(v.cliente)}</span>`)}
    ${row('Tipo y número documento informado', esc(cli && cli.doc && cli.doc !== '0' ? (cli.doc.includes('-') ? 'CUIT ' : 'DNI ') + cli.doc : 'Sin informar'))}
    ${row('Comprobante / Fecha Comprobante', `<span>${esc(v.comprobante)} -- ${fmtDate(v.fecha)}<small class="dv-badge">COMPROBANTE SIN VALIDEZ FISCAL</small></span>`)}
    ${row('Cargado por / Fecha Carga', `${esc(v.cargadoPor || v.vendedor || '-')} :: ${fmtDateTime(v.ts || v.fecha)}`)}
    ${row('Observaciones', `<span>${esc(v.obs || '')} <button class="pen" id="dvObs" title="Editar observaciones">✎</button></span>`)}
    ${row('Lista de Precios', 'General')}
    <div class="dv-items"><table class="grid"><thead><tr><th class="r">Cant</th><th>Detalle</th><th>Código</th><th class="r">I.V.A.</th><th class="r">Desc.</th><th class="r">P.U.Final</th><th class="r">Total</th></tr></thead><tbody>${items}</tbody></table></div>
    ${row('Cantidades', `${(v.items || []).length} ítems / ${fmtNum(unidades, unidades % 1 ? 2 : 0)} unidades`)}
    ${v.recargo ? row(v.recargo < 0 ? 'Descuento sobre la venta' : 'Recargo sobre la venta', fmtMoney(v.recargo)) : ''}
    ${row('Total', `<b>${fmtMoney(v.total)}</b>`)}
    ${row('Concepto de débito fiscal', 'Venta de Cosas Muebles, Obras, Locaciones y/o Prestaciones de Servicios')}
    <div class="dv-sep"></div>
    ${row('Condición', esc(v.condicion))}
    ${row('Saldo', v.anulada ? 'Anulada' : v.saldo > 0 ? `<b class="dehab">${fmtMoney(v.saldo)}</b>` : 'Cobrado')}
    ${row('Caja', esc(v.caja || CONFIG.cajaSeleccionada))}
    <div class="dv-sep"></div>
    ${row('Vendedor', esc(v.vendedor || v.cargadoPor || '-'))}
    ${row('Sucursal', esc(v.sucursal || CONFIG.sucursal))}
    ${row('Canal', esc(v.canal && v.canal !== 'Todos' ? v.canal : 'Mostrador [Venta Directa]'))}
    ${row('Método de Entrega', esc(v.entrega || 'Entrega total sin remito'))}
  </div>
  <div data-p="ent" class="dv hidden">
    ${row('Método de Entrega', esc(v.entrega || '-'))}
    ${row('Domicilio de Entrega', esc(cli && cli.domicilio && cli.domicilio !== '-' ? cli.domicilio : 'Sin domicilio'))}
    ${row('Estado', entregado ? '<span class="st ok">Entregado</span>' : '<span class="st warn">Pendiente de entrega</span>')}
    ${entregado || v.anulada ? '' : '<p><button class="btn green" id="dvEntregar">Marcar como entregado (descuenta stock)</button></p>'}
  </div>
  <div data-p="info" class="dv hidden">
    ${row('Gravado', fmtMoney(v.gravado != null ? v.gravado : v.total / 1.21))}
    ${row('IVA 21%', fmtMoney(v.iva21 != null ? v.iva21 : v.total - v.total / 1.21))}
    ${row('IVA 10,5%', fmtMoney(v.iva105 || 0))}
    ${row('Exento / No Grav.', fmtMoney(v.exento || 0))}
    ${row('Trib. y Percep.', fmtMoney(v.percep || 0))}
    ${row('Moneda / Cotización', 'Pesos / 1,00')}
    ${row('Punto de Venta', esc(CONFIG.puntoVenta))}
    ${row('ID interno', esc(v.id))}
  </div>
  ${admin ? `<div data-p="cos" class="dv hidden">
    <div class="dv-items"><table class="grid"><thead><tr><th>Producto</th><th class="r">Cant</th><th class="r">Costo unit.</th><th class="r">Costo total</th><th class="r">Venta neta</th><th class="r">Margen</th></tr></thead><tbody>
    ${(v.items || []).map((i) => { const net = i.sub / (1 + (i.iva || 0) / 100); const c = (i.costo || 0) * i.cant; return `<tr><td>${esc(i.desc)}</td><td class="r">${fmtNum(i.cant)}</td><td class="r">${fmtMoney(i.costo || 0)}</td><td class="r">${fmtMoney(c)}</td><td class="r">${fmtMoney(net)}</td><td class="r">${net ? fmtNum((net - c) / net * 100, 1) + ' %' : '-'}</td></tr>`; }).join('')}
    </tbody></table></div>
    ${row('Costo total', fmtMoney(costoTot))}
    ${row('Venta neta (sin IVA)', fmtMoney(netoVenta))}
    ${row('Ganancia bruta', `<b>${fmtMoney(netoVenta - costoTot)}</b>`)}
  </div>` : ''}`;

  const idx = order.findIndex((x) => x.id === v.id);
  const go = (d) => { const n = order[idx + d]; if (n) { close(); state.sel.ventas = n.id; openDetalleVenta(n); } else toast(d < 0 ? 'Es la primera venta de la lista.' : 'Es la última venta de la lista.'); };
  const buttons = [
    { label: '←', cls: 'nav', fn: () => { go(-1); return false; } },
    { label: '→', cls: 'nav', fn: () => { go(1); return false; } },
    { label: 'N.D.C.', fn: () => { toast('Notas de crédito: usá "Anular" para revertir la venta completa.'); return false; } },
    { label: 'N.D.D.', fn: () => { toast('Notas de débito: no disponibles en esta versión.'); return false; } },
    { label: 'Copiar', fn: () => { openAltaVenta({ clienteId: v.clienteId, items: v.items, obs: v.obs, condicion: v.condicion }); } },
    { label: 'Imprimir', cls: 'primary', fn: () => { openTicket(v); return false; } },
    { label: 'Vale de Cambio', fn: () => { openTicket(v, 'vale'); return false; } }
  ];
  if (admin) {
    buttons.push({ label: 'Eliminar', fn: () => { eliminarVenta(v, close); return false; } });
    buttons.push({ label: 'Anular', fn: () => { anularVenta(v, () => { close(); openDetalleVenta(v); }); return false; } });
  }
  const { ov, close } = openModal({ title: 'Detalle Venta', body, buttons, cls: 'dv-modal', headIcons: true });
  $$('.tabs2 button', ov).forEach((b) => b.onclick = () => {
    $$('.tabs2 button', ov).forEach((x) => x.classList.toggle('on', x === b));
    $$('[data-p]', ov).forEach((p) => p.classList.toggle('hidden', p.dataset.p !== b.dataset.t));
  });
  $('#dvObs', ov).onclick = () => {
    openModal({ title: 'Observaciones', body: `<label class="fld">Observaciones<textarea id="obsT">${esc(v.obs || '')}</textarea></label>`,
      buttons: [{ label: 'Cancelar' }, { label: 'Guardar', cls: 'primary', fn: (o2) => { v.obs = $('#obsT', o2).value.trim(); logAct('Ventas', 'Editó observaciones', v.comprobante); saveDB(); renderGrid(); close(); openDetalleVenta(v); } }] });
  };
  const ent = $('#dvEntregar', ov);
  if (ent) ent.onclick = () => {
    (v.items || []).forEach((it) => {
      const p = findProducto(it.productoId); if (!p) return;
      p.stkSuc -= it.cant; p.stkTotal -= it.cant;
      db.stock.push({ id: newId(), fecha: todayISO(), productoId: p.id, producto: p.nombre, tipo: 'Egreso por Venta', cantidad: -it.cant, sucursal: CONFIG.sucursal, comprobante: v.comprobante, usuario: CONFIG.usuario });
    });
    v.entregado = true; logAct('Ventas', 'Entrega de mercadería', v.comprobante); saveDB(); close(); openDetalleVenta(v); toast('Mercadería entregada: stock actualizado');
  };
}
function getRowsFor(mod) { const prev = state.mod; state.mod = mod; const r = getRows(); state.mod = prev; return r; }

function eliminarVenta(v, after) {
  if (!isAdmin()) return;
  confirmBox(`¿Eliminar definitivamente la venta <b>${esc(v.comprobante)}</b>? Se devuelve el stock, se quitan sus movimientos de caja y se descuenta el saldo del cliente. No se puede deshacer.`, () => {
    if (!v.anulada) {
      const cli = findCliente(v.clienteId);
      if (v.saldo > 0 && cli) cli.saldo = Math.max(0, cli.saldo - v.saldo);
      if (!String(v.entrega || '').includes('No mueve') || v.entregado) (v.items || []).forEach((it) => { const p = findProducto(it.productoId); if (p) { p.stkSuc += it.cant; p.stkTotal += it.cant; } });
    }
    db.caja = db.caja.filter((c) => c.comprobante !== v.comprobante);
    db.stock = db.stock.filter((s) => s.comprobante !== v.comprobante);
    db.ventas.splice(db.ventas.indexOf(v), 1);
    logAct('Ventas', 'Eliminación de venta', `${v.comprobante} · ${v.cliente} · ${fmtMoney(v.total)}`);
    saveDB(); if (after) after(); render(); toast('Venta eliminada');
  }, 'Eliminar');
}

/* ---------------- TICKET ---------------- */
const TICKET_CSS = `
  *{box-sizing:border-box} body{margin:0;font-family:Arial,Helvetica,sans-serif;color:#000}
  .tk{width:var(--w,72mm);padding:2mm 1mm;font-size:11.5px;line-height:1.35;background:#fff}
  .tk + .tk{page-break-before:always;break-before:page}
  .tk-brand{text-align:center;font-weight:900;font-size:19px;letter-spacing:.5px;line-height:1.1}
  .tk-brand small{display:block;font-size:10px;font-weight:700;letter-spacing:2px}
  .tk-c{text-align:center} .tk-r{text-align:right} .tk hr{border:0;border-top:1px solid #000;margin:4px 0}
  .tk-it{margin:3px 0} .tk-row{display:flex;justify-content:space-between;gap:6px}
  .tk-tot{font-size:16px;font-weight:700;text-align:right;margin:6px 0}
  .tk-small{font-size:10px} .tk-b{font-weight:700} .tk-copy{text-align:center;font-size:10px;font-weight:700;border:1px solid #000;margin:3px 0;padding:1px}
  .tk-note{text-align:center;font-size:10px;margin-top:4px}
  @page{size:var(--pw,80mm) auto;margin:2mm}`;

function ticketHTML(v, tipo = 'ticket', copia = '') {
  const cli = findCliente(v.clienteId);
  const vale = tipo === 'vale';
  const items = (v.items || []).map((i) => `<div class="tk-it">
      <div>${esc(i.codigo || '')}${i.marca ? ' - ' + esc(i.marca) : ''}</div>
      <div>${esc(i.desc)}</div>
      <div class="tk-row"><span>${fmtNum(i.cant)}${vale ? ' u.' : ' x ' + fmtNum(i.pu)}</span>${vale ? '' : `<span>${fmtNum(i.sub)}</span>`}</div></div>`).join('');
  const recPct = v.recargo && v.total ? (v.recargo / (v.total - v.recargo - (v.percep || 0))) * 100 : 0;
  return `<div class="tk">
    <div class="tk-brand">${esc(CONFIG.empresa)}<small>${esc(CONFIG.nombreSistema)}</small></div>
    <hr>
    <div class="tk-c">${CONFIG.razonSocial ? 'de ' + esc(CONFIG.razonSocial) + '<br>' : ''}${esc(CONFIG.sucursal)}${CONFIG.direccion ? '<br>' + esc(CONFIG.direccion) : ''}${CONFIG.telefono ? '<br>Tel: ' + esc(CONFIG.telefono) : ''}</div>
    <div class="tk-c tk-b">${vale ? 'VALE DE CAMBIO' : 'Nº ' + esc(v.comprobante.replace(/^NDP \[X\] /, ''))} - ${fmtDateTime(v.ts || v.fecha)}</div>
    ${vale ? `<div class="tk-c">Comprobante ${esc(v.comprobante)}</div>` : ''}
    ${copia ? `<div class="tk-copy">${copia}</div>` : ''}
    <hr>
    <div>${esc(v.cliente)}</div>
    ${cli && cli.doc && cli.doc !== '0' ? `<div>${cli.doc.includes('-') ? 'CUIT' : 'DNI'} Nro. ${esc(cli.doc)}</div>` : ''}
    ${cli && cli.domicilio && cli.domicilio !== '-' ? `<div>Dir: ${esc(cli.domicilio)}</div>` : ''}
    ${vale ? '' : `<div class="tk-small">F.Pago: ${esc(v.condicion)} | 1 Cuota</div>`}
    <hr>
    <div class="tk-small">Cod. Interno - Marca<br>Producto</div>
    <div class="tk-row tk-small"><span>Cant.${vale ? '' : ' x Precio Unit.'}</span>${vale ? '' : '<span>IMPORTE</span>'}</div>
    <hr>
    ${items}
    ${vale ? '' : `${recPct ? `<div class="tk-row tk-small"><span>${recPct < 0 ? 'Descuento' : 'Recargo'} sobre la venta: ${fmtNum(recPct, 0)}%</span><span>${fmtNum(v.recargo)}</span></div>` : ''}
    <div class="tk-tot">Total: ${fmtNum(v.total)}</div>`}
    <div class="tk-c tk-b tk-small">Atendido por: ${esc(v.vendedor || v.cargadoPor || CONFIG.usuario)}</div>
    ${v.obs ? `<hr><div class="tk-small">OBS: ${esc(v.obs)}</div>` : ''}
    <hr>
    <div class="tk-note">${vale ? 'Válido para cambio dentro de los 30 días, con este vale y el producto en su empaque original.' : 'Comprobante no válido como factura'}</div>
    ${CONFIG.pieTicket ? `<div class="tk-note tk-b">${esc(CONFIG.pieTicket)}</div>` : ''}
  </div>`;
}

function openTicket(v, tipo = 'ticket') {
  const ancho = prefs.ticketAncho || '80';
  let copias = prefs.ticketCopias || 1;
  const build = () => {
    const w = ancho === '58' ? '50mm' : '72mm';
    const pages = copias === 2 ? [ticketHTML(v, tipo, 'ORIGINAL'), ticketHTML(v, tipo, 'DUPLICADO')] : [ticketHTML(v, tipo)];
    return { html: pages.join(''), w };
  };
  const body = `
    <div class="tk-toolbar">
      <label>Copias <select id="tkC"><option value="1" ${copias === 1 ? 'selected' : ''}>1</option><option value="2" ${copias === 2 ? 'selected' : ''}>2 (original y duplicado)</option></select></label>
      <label>Papel <select id="tkW"><option value="80" ${ancho === '80' ? 'selected' : ''}>Ticketera 80 mm</option><option value="58" ${ancho === '58' ? 'selected' : ''}>Ticketera 58 mm</option></select></label>
    </div>
    <div class="tk-preview"><style>${TICKET_CSS.replace(/@page[^}]*}/, '')}</style><div id="tkArea"></div></div>`;
  const { ov } = openModal({ title: tipo === 'vale' ? 'Vista previa · Vale de cambio' : 'Vista previa de impresión', body, cls: 'tk-modal',
    buttons: [
      { label: 'Enviar por WhatsApp', fn: () => { enviarWhatsApp(v); return false; } },
      { label: 'Cerrar' },
      { label: 'Imprimir', cls: 'primary', fn: () => { const b = build(); printDoc(b.html, v.comprobante, b.w, ancho === '58' ? '58mm' : '80mm'); return false; } }
    ] });
  const draw = () => { const b = build(); const a = $('#tkArea', ov); a.innerHTML = b.html; a.style.setProperty('--w', b.w); };
  $('#tkC', ov).onchange = (e) => { copias = +e.target.value; prefs.ticketCopias = copias; savePrefs(); draw(); };
  $('#tkW', ov).onchange = (e) => { prefs.ticketAncho = e.target.value; savePrefs(); ov.remove(); openTicket(v, tipo); };
  draw();
}

function printDoc(html, title, w = '72mm', pw = '80mm', css = TICKET_CSS) {
  const f = document.createElement('iframe');
  f.style.cssText = 'position:fixed;right:0;bottom:0;width:0;height:0;border:0;visibility:hidden';
  document.body.appendChild(f);
  const d = f.contentDocument;
  d.open();
  d.write(`<!DOCTYPE html><html><head><meta charset="utf-8"><title>${esc(title)}</title><style>:root{--w:${w};--pw:${pw}}${css.replace('var(--pw,80mm)', pw)}</style></head><body>${html}</body></html>`);
  d.close();
  setTimeout(() => { try { f.contentWindow.focus(); f.contentWindow.print(); } catch (e) { toast('No se pudo abrir la impresión.'); } setTimeout(() => f.remove(), 3000); }, 250);
}

function enviarWhatsApp(v) {
  const cli = findCliente(v.clienteId);
  const lines = [`*${CONFIG.empresa}* - ${CONFIG.sucursal}`, `Comprobante ${v.comprobante} - ${fmtDate(v.fecha)}`, `Cliente: ${v.cliente}`, ''];
  (v.items || []).forEach((i) => lines.push(`${fmtNum(i.cant)} x ${i.desc} - $ ${fmtNum(i.sub)}`));
  lines.push('', `*Total: $ ${fmtNum(v.total)}*`, `Forma de pago: ${v.condicion}`);
  if (CONFIG.pieTicket) lines.push('', CONFIG.pieTicket);
  let tel = cli && cli.celular ? cli.celular.replace(/\D/g, '') : '';
  if (tel) { tel = tel.replace(/^0/, ''); if (!tel.startsWith('54')) tel = '549' + tel; }
  window.open(`https://wa.me/${tel}?text=${encodeURIComponent(lines.join('\n'))}`, '_blank');
}

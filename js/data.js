/* =========================================================
   Datos de ejemplo FICTICIOS (nombres, DNI y celulares inventados)
   ========================================================= */
function generateSampleData() {
  // Generador pseudoaleatorio con semilla (siempre los mismos datos)
  let seed = 20261216;
  const rnd = () => { seed = (seed * 1103515245 + 12345) % 2147483648; return seed / 2147483648; };
  const pick = (a) => a[Math.floor(rnd() * a.length)];
  const int = (a, b) => a + Math.floor(rnd() * (b - a + 1));
  const iso = (d) => { const z = (n) => String(n).padStart(2, '0'); return `${d.getFullYear()}-${z(d.getMonth() + 1)}-${z(d.getDate())}`; };
  const daysAgo = (n) => { const d = new Date(); d.setDate(d.getDate() - n); return iso(d); };
  let idc = 1; const id = () => 'id' + (idc++);

  const db = { clientes: [], productos: [], ventas: [], caja: [], compras: [], stock: [], presupuestos: [],
    seq: { venta: 376250, presupuesto: 1200, compra: 5400 } };

  /* ---------- CLIENTES ---------- */
  const apellidos = ['ARGAÑARAZ', 'BAZÁN', 'CÓRDOBA', 'DÍAZ', 'ESCALANTE', 'FIGUEROA', 'GUZMÁN', 'HERRERA', 'IBÁÑEZ', 'JUÁREZ', 'LEDESMA', 'MOLINA', 'NIEVA', 'OLMOS', 'PAEZ', 'QUIROGA', 'ROJAS', 'SOSA', 'TAPIA', 'VEGA', 'VILLAFAÑE', 'ZALAZAR', 'ACOSTA', 'BRIZUELA', 'CASTRO', 'DOMÍNGUEZ', 'FERREYRA', 'GÓMEZ', 'LUNA', 'MERCADO'];
  const nombres = ['JUAN CARLOS', 'MARÍA JOSÉ', 'LUCAS', 'FLORENCIA', 'MATÍAS', 'CAROLINA', 'NICOLÁS', 'VALERIA', 'FACUNDO', 'ROMINA', 'GASTÓN', 'NATALIA', 'EZEQUIEL', 'SOFÍA', 'RAMIRO', 'PAULA', 'AGUSTÍN', 'MICAELA', 'DIEGO', 'LORENA'];
  const empresas = ['MOTOS DEL VALLE SRL', 'TALLER EL RAYO', 'MENSAJERÍA RÁPIDA SAS', 'DELIVERY NORTE', 'SERVICE 2 RUEDAS', 'REPUESTOS LA ESQUINA', 'MOTO CENTRO SUR', 'TALLER LOS AMIGOS'];
  const fantasias = ['', '', '', 'EL RAYO', 'RÁPIDO', 'LA ESQUINA', '2 RUEDAS', 'MOTOMANÍA', ''];
  const calles = ['AV. BELGRANO', 'SARMIENTO', 'RIVADAVIA', 'SAN MARTÍN', 'ESQUIÚ', 'MAIPÚ', 'AV. GÜEMES', 'JUNÍN', 'MOTA BOTELLO', 'AV. VIRGEN DEL VALLE', 'CHACABUCO', 'TUCUMÁN'];
  const obsList = ['', '', '', 'CLIENTE DE TALLER', 'PIDE FACTURA A', 'LLAMAR ANTES DE ENTREGAR', 'MAYORISTA', ''];
  const obsVtaList = ['', '', '', 'DESC. 5%', 'SOLO CONTADO', 'CTA CTE 30 DÍAS', ''];

  db.clientes.push({ id: id(), nombre: 'CONSUMIDOR FINAL', fantasia: '', domicilio: '-', doc: '0', celular: '', obs: '', obsVta: '', saldo: 0, ctaHab: false });
  for (let i = 0; i < 39; i++) {
    const esEmpresa = i % 6 === 5;
    const nombre = esEmpresa ? empresas[(i / 6 | 0) % empresas.length] : `${pick(apellidos)} ${pick(nombres)}`;
    const dni = int(20000000, 45999999);
    const dniTxt = String(dni).replace(/\B(?=(\d{3})+(?!\d))/g, '.');
    const doc = esEmpresa ? `30-${dni}-${int(0, 9)}` : dniTxt;
    const ctaHab = rnd() > 0.25;
    db.clientes.push({
      id: id(), nombre, fantasia: esEmpresa ? pick(fantasias) : '',
      domicilio: `${pick(calles)} ${int(100, 2500)}`, doc,
      celular: `383 4${int(100000, 999999)}`,
      obs: pick(obsList), obsVta: pick(obsVtaList),
      saldo: ctaHab && rnd() > 0.6 ? int(5, 180) * 1000 : 0, ctaHab
    });
  }

  /* ---------- PRODUCTOS ---------- */
  const P = [
    ['ILUMINACIÓN', 'GENÉRICA', 'LÁMPARA LED H4 12V 6000K', '', 9945],
    ['ILUMINACIÓN', 'GENÉRICA', 'LÁMPARA LED H6 MOTO 12V', '', 7450],
    ['ILUMINACIÓN', 'OSRAM', 'LÁMPARA HALÓGENA H4 35/35W', '', 4890],
    ['ILUMINACIÓN', 'GENÉRICA', 'LÁMPARA GIRO 12V 10W (x10)', '', 3200],
    ['ILUMINACIÓN', 'MD', 'FARO AUXILIAR LED REDONDO', 'MD ACCESORIOS', 18900],
    ['ILUMINACIÓN', 'MD', 'GIRO LED SECUENCIAL (PAR)', 'MD ACCESORIOS', 12500],
    ['FRENOS', 'FRAS-LE', 'PASTILLA DE FRENO DEL. HONDA CG 150', '', 6700],
    ['FRENOS', 'FRAS-LE', 'PASTILLA DE FRENO DEL. XRE 300', 'XRE 300', 11850],
    ['FRENOS', 'GENÉRICA', 'PASTILLA DE FRENO TRAS. YAMAHA FZ', '', 5900],
    ['FRENOS', 'GENÉRICA', 'ZAPATA DE FRENO 110CC (JUEGO)', '', 4300],
    ['FRENOS', 'GENÉRICA', 'DISCO DE FRENO DEL. XRE 300', 'XRE 300', 38900],
    ['FRENOS', 'GENÉRICA', 'MANIJA DE FRENO ALUMINIO', '', 5600],
    ['MOTOR', 'KIT PRO', 'KIT CILINDRO 150CC CG (PISTÓN Y AROS)', '', 54900],
    ['MOTOR', 'KIT PRO', 'KIT CILINDRO 110CC BIZ', '', 41500],
    ['MOTOR', 'KIT PRO', 'KIT CILINDRO 200CC', '', 68700],
    ['MOTOR', 'GENÉRICA', 'JUNTA TAPA DE CILINDRO 150CC', '', 2900],
    ['MOTOR', 'GENÉRICA', 'JUEGO DE JUNTAS COMPLETO 110CC', '', 7800],
    ['MOTOR', 'GENÉRICA', 'CADENA DE DISTRIBUCIÓN 90L', '', 8900],
    ['MOTOR', 'GENÉRICA', 'TENSOR DE DISTRIBUCIÓN XRE 300', 'XRE 300', 21400],
    ['ELÉCTRICO', 'GENÉRICA', 'FUSIBLE 15A TIPO FICHA (x10)', '', 1800],
    ['ELÉCTRICO', 'GENÉRICA', 'FUSIBLE 10A TIPO FICHA (x10)', '', 1800],
    ['ELÉCTRICO', 'NGK', 'BUJÍA C7HSA', '', 4200],
    ['ELÉCTRICO', 'NGK', 'BUJÍA CR8E', '', 7900],
    ['ELÉCTRICO', 'GENÉRICA', 'REGULADOR DE VOLTAJE 5 CABLES', '', 13900],
    ['ELÉCTRICO', 'GENÉRICA', 'BOBINA DE ENCENDIDO 150CC', '', 11200],
    ['ELÉCTRICO', 'GENÉRICA', 'CDI 150CC', '', 15600],
    ['ELÉCTRICO', 'GENÉRICA', 'CABLE UNIPOLAR 1MM ROJO', 'PRECIO X METRO', 450],
    ['ELÉCTRICO', 'GENÉRICA', 'CABLE UNIPOLAR 1MM NEGRO', 'PRECIO X METRO', 450],
    ['ELÉCTRICO', 'YUASA', 'BATERÍA 12V 5AH GEL', '', 39800],
    ['ELÉCTRICO', 'GENÉRICA', 'RELAY DE ARRANQUE', '', 6900],
    ['TRANSMISIÓN', 'RIFFEL', 'KIT TRANSMISIÓN CG 150 (CORONA/PIÑÓN/CADENA)', '', 42500],
    ['TRANSMISIÓN', 'RIFFEL', 'CADENA 428H X 118', '', 19800],
    ['TRANSMISIÓN', 'GENÉRICA', 'CORONA 43T 428', '', 12900],
    ['TRANSMISIÓN', 'GENÉRICA', 'PIÑÓN 15T 428', '', 4900],
    ['TRANSMISIÓN', 'GENÉRICA', 'KIT TRANSMISIÓN XRE 300', 'XRE 300', 89900],
    ['TRANSMISIÓN', 'GENÉRICA', 'CABLE DE EMBRAGUE 150CC', '', 4800],
    ['TRANSMISIÓN', 'GENÉRICA', 'DISCOS DE EMBRAGUE 150CC (JUEGO)', '', 17900],
    ['FILTROS Y LUBRICANTES', 'MOTUL', 'ACEITE 4T 20W50 MINERAL 1L', '', 9800],
    ['FILTROS Y LUBRICANTES', 'MOTUL', 'ACEITE 4T 10W40 SEMISINTÉTICO 1L', '', 14500],
    ['FILTROS Y LUBRICANTES', 'GENÉRICA', 'FILTRO DE ACEITE XRE 300', 'XRE 300', 6300],
    ['FILTROS Y LUBRICANTES', 'GENÉRICA', 'FILTRO DE AIRE CG 150', '', 5200],
    ['FILTROS Y LUBRICANTES', 'GENÉRICA', 'FILTRO DE NAFTA UNIVERSAL', '', 1900],
    ['FILTROS Y LUBRICANTES', 'GENÉRICA', 'LUBRICANTE DE CADENA SPRAY', '', 8700],
    ['NEUMÁTICOS', 'PIRELLI', 'CUBIERTA 2.75-18 TRASERA', '', 48900],
    ['NEUMÁTICOS', 'PIRELLI', 'CUBIERTA 90/90-19 DELANTERA', '', 61200],
    ['NEUMÁTICOS', 'GENÉRICA', 'CÁMARA 3.00-18', '', 8900],
    ['NEUMÁTICOS', 'GENÉRICA', 'CÁMARA 2.75-21', '', 9400],
    ['ACCESORIOS', 'MD', 'ESPEJO RETROVISOR UNIVERSAL (PAR)', 'MD ACCESORIOS', 9900],
    ['ACCESORIOS', 'MD', 'PUÑOS ANTIDESLIZANTES', 'MD ACCESORIOS', 6800],
    ['ACCESORIOS', 'GENÉRICA', 'PORTA CELULAR PARA MANUBRIO', '', 11900],
    ['ACCESORIOS', 'GENÉRICA', 'CANDADO DISCO DE FRENO', '', 14800],
    ['ACCESORIOS', 'GENÉRICA', 'CUBRE MOTO TALLE L', '', 16500],
    ['ACCESORIOS', 'GENÉRICA', 'BAÚL TRASERO 30L', '', 45800],
    ['CASCOS', 'HAWK', 'CASCO INTEGRAL NEGRO MATE TALLE M', '', 89900],
    ['CASCOS', 'HAWK', 'CASCO ABIERTO BLANCO TALLE L', '', 54900],
    ['SUSPENSIÓN', 'GENÉRICA', 'AMORTIGUADOR TRASERO 110CC (PAR)', '', 39800],
    ['SUSPENSIÓN', 'GENÉRICA', 'RETÉN DE BARRAL 31X43', '', 3900],
    ['SUSPENSIÓN', 'GENÉRICA', 'RULEMÁN 6301 2RS', '', 3600],
    ['COMANDOS', 'GENÉRICA', 'CABLE DE ACELERADOR 150CC', '', 4600],
    ['COMANDOS', 'GENÉRICA', 'LLAVE DE LUCES COMPLETA', '', 12800]
  ];
  P.forEach((p, i) => {
    const sinStock = i % 9 === 4;
    const suc = sinStock ? 0 : int(1, 40);
    db.productos.push({
      id: id(), categoria: p[0], marca: p[1], nombre: p[2], tag: p[3],
      codInt: String(1000 + i * 7), stkSuc: suc, stkTotal: suc + (sinStock ? int(0, 1) * int(1, 6) : int(0, 25)),
      precio: p[4], costo: Math.round(p[4] / 1.21 * (0.55 + rnd() * 0.15)), iva: 21, actualizado: daysAgo(int(0, 90)),
      codBarras: '779' + String(int(1000000000, 9999999999))
    });
  });

  /* ---------- VENTAS (+ caja + stock) ---------- */
  const conds = ['Contado Efectivo', 'Contado Efectivo', 'Tarjeta Débito', 'Tarjeta Crédito', 'Cuenta Corriente'];
  const ventas = [];
  for (let i = 0; i < 30; i++) ventas.push(int(0, 30));
  ventas.sort((a, b) => b - a);
  ventas.forEach((dias) => {
    const cli = rnd() > 0.35 ? pick(db.clientes.slice(1)) : db.clientes[0];
    let cond = pick(conds);
    if (cond === 'Cuenta Corriente' && !cli.ctaHab) cond = 'Contado Efectivo';
    const items = [];
    const n = int(1, 3);
    for (let k = 0; k < n; k++) {
      const p = pick(db.productos);
      const cant = p.tag === 'PRECIO X METRO' ? int(2, 10) : int(1, 2);
      items.push({ productoId: p.id, desc: p.nombre, codigo: p.codInt, marca: p.marca, costo: p.costo, cant, iva: 21, rec: 0, pu: p.precio, sub: cant * p.precio });
    }
    const total = items.reduce((s, x) => s + x.sub, 0);
    const numero = ++db.seq.venta;
    const comprobante = `NDP [X] 0001-${String(numero).padStart(8, '0')}`;
    const fecha = daysAgo(dias);
    const cc = cond === 'Cuenta Corriente';
    const pagado = cc && rnd() > 0.5;
    let ts = `${fecha}T${String(int(9, 20)).padStart(2, '0')}:${String(int(0, 59)).padStart(2, '0')}:00`;
    { const n = new Date(); const ahora = `${iso(n)}T${String(n.getHours()).padStart(2, '0')}:${String(n.getMinutes()).padStart(2, '0')}:00`; if (ts > ahora) ts = `${fecha}T00:00:00`; }
    db.ventas.push({ id: id(), fecha, clienteId: cli.id, cliente: cli.nombre, numero, comprobante, total, condicion: cond,
      saldo: cc && !pagado ? total : 0, obs: '', items, entrega: 'Entrega total SIN Remito (Mueve Stock)', ts, vendedor: 'Administrativo', cargadoPor: 'Administrativo', sucursal: 'SUR', canal: 'Mostrador' });
    if (!cc) {
      const ef = cond.startsWith('Contado') ? total : 0;
      db.caja.push({ id: id(), ts, fecha, movimiento: 'Venta', tercero: cli.nombre, comprobante, obs: '', efectivo: ef, valores: 0, bancos: 0, debito: cond === 'Tarjeta Débito' ? total : 0, credito: cond === 'Tarjeta Crédito' ? total : 0 });
    } else if (pagado) {
      db.caja.push({ id: id(), ts, fecha, movimiento: 'Cobranza', tercero: cli.nombre, comprobante, obs: 'Cobro cta. cte.', efectivo: total, valores: 0, bancos: 0, debito: 0, credito: 0 });
    }
    items.forEach((it) => db.stock.push({ id: id(), fecha, productoId: it.productoId, producto: it.desc, tipo: 'Egreso por Venta', cantidad: -it.cant, sucursal: 'SUR', comprobante, usuario: 'Administrativo' }));
  });

  /* ---------- COMPRAS ---------- */
  const provs = ['DISTRIBUIDORA MOTOPARTES SA', 'REPUESTOS DEL NORTE SRL', 'IMPORTADORA DOS RUEDAS', 'LUBRICANTES CATAMARCA', 'NEUMÁTICOS DEL CENTRO'];
  for (let i = 0; i < 15; i++) {
    const fecha = daysAgo(int(0, 60));
    const numero = ++db.seq.compra;
    const total = int(80, 900) * 1000;
    db.compras.push({ id: id(), fecha, proveedor: pick(provs), comprobante: `FC A 0003-${String(numero).padStart(8, '0')}`, total,
      condicion: pick(['Contado', 'Cuenta Corriente', 'Transferencia']), estado: pick(['Recibida', 'Recibida', 'Pendiente']) });
  }
  // Ingreso de stock de ejemplo
  for (let i = 0; i < 12; i++) {
    const p = pick(db.productos);
    db.stock.push({ id: id(), fecha: daysAgo(int(31, 60)), productoId: p.id, producto: p.nombre, tipo: 'Ingreso por Compra', cantidad: int(5, 30), sucursal: 'SUR', comprobante: pick(db.compras).comprobante, usuario: 'Administrativo' });
  }

  /* ---------- PRESUPUESTOS ---------- */
  for (let i = 0; i < 15; i++) {
    const cli = pick(db.clientes.slice(1));
    const numero = ++db.seq.presupuesto;
    db.presupuestos.push({ id: id(), fecha: daysAgo(int(0, 45)), clienteId: cli.id, cliente: cli.nombre,
      numero: `PRE 0001-${String(numero).padStart(8, '0')}`, total: int(10, 250) * 1000,
      estado: pick(['Pendiente', 'Pendiente', 'Aprobado', 'Rechazado', 'Vencido']), obs: '' });
  }

  db._idc = idc;
  return db;
}

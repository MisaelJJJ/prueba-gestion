/* =========================================================
   APARIENCIA: nombre, logo, textos y colores
   (encabezado + pantalla de ingreso). Solo el administrativo
   la modifica. En modo online se guarda en la tabla pública
   "apariencia" para que se vea antes de iniciar sesión.
   ========================================================= */
const APARIENCIA_BASE = {
  empresa: 'Misael',
  nombreSistema: 'MJJJ',
  marcaSub: '★★★★ Empresas',
  textoIngreso: 'Ingresá con tu cuenta',
  logo: '',                 // vacío = logo original (img/logo-cuadrado.png)
  colorPrincipal: '#6B7280',
  colorFondo: '#111111'
};
const APARIENCIA_CACHE = 'prueba_apariencia_v1';
let APARIENCIA = { ...APARIENCIA_BASE };

function logoURL(a = APARIENCIA) { return a.logo || 'img/logo-cuadrado.png'; }
function marcaHTML(a = APARIENCIA) {
  return `${esc(a.nombreSistema)} ${esc(a.marcaSub || '').replace(/★+/g, (m) => `<span class="stars">${m}</span>`)}`;
}
function oscurecer(hex, f = 0.82) {
  const m = /^#?([0-9a-f]{6})$/i.exec(hex || ''); if (!m) return hex;
  const n = parseInt(m[1], 16);
  const c = [(n >> 16) & 255, (n >> 8) & 255, n & 255].map((v) => Math.round(v * f));
  return '#' + c.map((v) => v.toString(16).padStart(2, '0')).join('');
}
function aplicarApariencia(a, guardarCache = true) {
  APARIENCIA = { ...APARIENCIA_BASE, ...(a || {}) };
  CONFIG.empresa = APARIENCIA.empresa;
  CONFIG.nombreSistema = APARIENCIA.nombreSistema;
  const root = document.documentElement.style;
  root.setProperty('--celeste', APARIENCIA.colorPrincipal);
  root.setProperty('--celeste-dark', oscurecer(APARIENCIA.colorPrincipal));
  root.setProperty('--login-bg', APARIENCIA.colorFondo);
  $$('img.logo').forEach((img) => { img.src = logoURL(); });
  let fav = document.querySelector('link[rel="icon"]');
  if (fav) fav.href = APARIENCIA.logo || 'img/favicon.png';
  if (typeof applyBranding === 'function' && $('#brandCompany')) applyBranding();
  if (guardarCache) { try { localStorage.setItem(APARIENCIA_CACHE, JSON.stringify(APARIENCIA)); } catch (e) {} }
}
function reaplicarApariencia() { aplicarApariencia(APARIENCIA, false); }

// Pintar enseguida con lo último conocido (evita ver el nombre viejo al cargar)
(function () { let c = null; try { c = JSON.parse(localStorage.getItem(APARIENCIA_CACHE)); } catch (e) {} aplicarApariencia(c || {}, false); })();

async function cargarAparienciaNube(client) {
  try {
    const { data, error } = await client.from('apariencia').select('data').eq('id', 'general').maybeSingle();
    if (!error && data) aplicarApariencia(data.data);
  } catch (e) { /* sin conexión: queda la última conocida */ }
}
async function guardarApariencia(nueva) {
  const anterior = APARIENCIA;
  aplicarApariencia(nueva);
  if (typeof NUBE !== 'undefined' && NUBE.activa) {
    const { error } = await NUBE.client.from('apariencia').upsert({ id: 'general', data: APARIENCIA, actualizado: new Date().toISOString() });
    if (error) { aplicarApariencia(anterior); throw new Error(error.message); }
  } else {
    db.config.apariencia = APARIENCIA; saveDB();
  }
  logAct('Configuración', 'Apariencia', `Nombre: ${APARIENCIA.empresa} · Sistema: ${APARIENCIA.nombreSistema}${nueva.logo !== anterior.logo ? ' · cambió el logo' : ''}`);
  if (typeof NUBE !== 'undefined' && NUBE.activa) saveDB();
}

/* ---------------- Panel ---------------- */
function openApariencia() {
  if (!isAdmin()) { toast('Solo el usuario administrativo puede cambiar la apariencia.'); return; }
  let borrador = { ...APARIENCIA };
  const { ov } = openModal({ title: 'Apariencia e inicio de sesión', cls: 'ap-modal', body: `
    <div class="ap-grid">
      <div class="ap-form">
        <label class="fld">Nombre principal<input id="apEmp" maxlength="40"></label>
        <label class="fld">Nombre del sistema<input id="apSis" maxlength="30"></label>
        <label class="fld">Texto al lado del nombre del sistema<input id="apSub" maxlength="40" placeholder="Ej.: ★★★★ Empresas (dejalo vacío para no mostrar nada)"></label>
        <label class="fld">Mensaje de la pantalla de ingreso<input id="apIng" maxlength="60"></label>
        <div class="fld">Logo
          <div class="ap-logo"><img id="apLogoPrev" alt="">
            <div><button class="btn" id="apLogoBtn" type="button">Subir imagen…</button>
            <button class="btn" id="apLogoReset" type="button">Usar logo original</button>
            <div class="muted" style="margin-top:4px">PNG o JPG. Se ajusta solo a un cuadrado.</div></div>
          </div><input type="file" id="apLogoFile" accept="image/*" class="hidden"></div>
        <div class="ap-colors">
          <label class="fld">Color principal<span class="ap-color"><input type="color" id="apCol"><code id="apColTxt"></code></span></label>
          <label class="fld">Fondo de la pantalla de ingreso<span class="ap-color"><input type="color" id="apFon"><code id="apFonTxt"></code></span></label>
        </div>
      </div>
      <div class="ap-prev-wrap"><div class="muted" style="margin-bottom:6px">Vista previa</div><div class="ap-prev" id="apPrev"></div></div>
    </div>`,
    buttons: [
      { label: 'Restaurar valores originales', cls: 'danger', fn: () => { borrador = { ...APARIENCIA_BASE }; llenar(); return false; } },
      { label: 'Cancelar' },
      { label: 'Guardar', cls: 'primary', fn: async () => {
        if (!borrador.empresa.trim()) { toast('Completá el nombre principal.'); return false; }
        try { await guardarApariencia(borrador); toast('Apariencia guardada'); } catch (e) { toast('No se pudo guardar: ' + e.message); return false; }
      } }
    ] });
  const f = (id) => $('#' + id, ov);
  const preview = () => {
    f('apPrev').style.background = borrador.colorFondo;
    f('apPrev').innerHTML = `<div class="login-box ap-mini" style="--celeste:${borrador.colorPrincipal}">
      <img class="logo" src="${esc(logoURL(borrador))}" alt="">
      <div class="login-company">${esc(borrador.empresa)}</div>
      <div class="login-sub">${marcaHTML(borrador)}</div>
      <div class="login-label">${esc(borrador.textoIngreso)}</div>
      <div class="ap-fake">Email</div><div class="ap-fake">Contraseña</div>
      <div class="ap-fake-btn" style="background:${borrador.colorPrincipal}">Ingresar</div></div>`;
    f('apLogoPrev').src = logoURL(borrador);
    f('apColTxt').textContent = borrador.colorPrincipal; f('apFonTxt').textContent = borrador.colorFondo;
  };
  const llenar = () => {
    f('apEmp').value = borrador.empresa; f('apSis').value = borrador.nombreSistema; f('apSub').value = borrador.marcaSub;
    f('apIng').value = borrador.textoIngreso; f('apCol').value = borrador.colorPrincipal; f('apFon').value = borrador.colorFondo;
    preview();
  };
  [['apEmp', 'empresa'], ['apSis', 'nombreSistema'], ['apSub', 'marcaSub'], ['apIng', 'textoIngreso'], ['apCol', 'colorPrincipal'], ['apFon', 'colorFondo']]
    .forEach(([id, k]) => f(id).addEventListener('input', () => { borrador[k] = f(id).value; preview(); }));
  f('apLogoBtn').onclick = () => f('apLogoFile').click();
  f('apLogoReset').onclick = () => { borrador.logo = ''; preview(); };
  f('apLogoFile').onchange = (e) => {
    const file = e.target.files[0]; if (!file) return;
    if (!file.type.startsWith('image/')) { toast('Elegí un archivo de imagen.'); return; }
    const img = new Image();
    img.onload = () => {
      const S = 256, cv = document.createElement('canvas'); cv.width = S; cv.height = S;
      const ctx = cv.getContext('2d'); const r = Math.min(S / img.width, S / img.height);
      const w = img.width * r, h = img.height * r;
      ctx.drawImage(img, (S - w) / 2, (S - h) / 2, w, h);
      let url = cv.toDataURL('image/png');
      if (url.length > 180000) url = cv.toDataURL('image/webp', 0.9);
      borrador.logo = url; preview(); URL.revokeObjectURL(img.src);
    };
    img.onerror = () => toast('No se pudo leer la imagen.');
    img.src = URL.createObjectURL(file);
  };
  llenar();
}

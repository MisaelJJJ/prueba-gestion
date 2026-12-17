# Prueba — Sistema de gestión comercial (NUMERO UNO MOTOS)

Aplicación web **estática** (HTML + CSS + JavaScript puro, sin servidor) para la gestión de un local de repuestos de motos: Clientes, Ventas, Caja, Compras, Stock, Productos y Presupuestos.

Los datos se guardan en el **navegador** (localStorage). No hace falta instalar nada ni compilar.

## Estructura

```
index.html        → página principal
css/style.css     → estilos
js/data.js        → datos de ejemplo ficticios
js/app.js         → lógica de la aplicación (la constante CONFIG está al inicio)
README.md
```

## Probarlo en tu computadora

Hacé doble clic en `index.html`. Se abre en el navegador y ya funciona.

## Publicarlo en GitHub Pages

1. Entrá a [github.com](https://github.com) e iniciá sesión.
2. Arriba a la derecha: **+ → New repository**.
   - Nombre: por ejemplo `prueba-gestion`.
   - Dejalo en **Public** (GitHub Pages gratis requiere repositorio público).
   - Tocá **Create repository**.
3. En la página del repositorio nuevo tocá **uploading an existing file** (o **Add file → Upload files**).
4. Arrastrá **el contenido** de la carpeta (`index.html`, `README.md` y las carpetas `css` y `js`).
   Importante: `index.html` tiene que quedar en la raíz del repositorio, no dentro de otra carpeta.
5. Abajo tocá **Commit changes**.
6. Andá a **Settings → Pages**.
   - En **Source** elegí **Deploy from a branch**.
   - En **Branch** elegí **main** y la carpeta **/ (root)**.
   - Tocá **Save**.
7. Esperá 1 o 2 minutos y recargá la página de Settings → Pages. Arriba aparece el enlace, del tipo:
   `https://TU-USUARIO.github.io/prueba-gestion/`

Para actualizar la app después: subí de nuevo los archivos modificados (Add file → Upload files) y hacé **Commit**. GitHub Pages se actualiza solo en uno o dos minutos (si no ves el cambio, recargá con Ctrl + F5).

## Cambiar el nombre y los datos fijos

Abrí `js/app.js`; al principio está:

```js
const CONFIG = {
  nombreSistema: 'Prueba',
  empresa: 'NUMERO UNO MOTOS',
  usuario: 'Administrativo',
  sucursal: 'SUR',
  ...
};
```

Cambiá los textos entre comillas y guardá.

## Datos

- La primera vez carga **datos de ejemplo ficticios** (40 clientes, 60 productos, 30 ventas, compras y presupuestos).
- En **Configuración** (engranaje de abajo o menú del usuario) tenés:
  - **Cargar datos de ejemplo**
  - **Borrar todo**
  - **Exportar / Importar respaldo (.json)** para pasar los datos a otra computadora.
- ⚠️ Los datos quedan guardados **solo en ese navegador y esa computadora**. Si se borran los datos de navegación, se pierden. Hacé respaldos seguido con *Exportar*.

## Modo online (Supabase)

La app guarda todo en una base de datos **Supabase** (proyecto `numero-uno-gestion`), así que funciona desde cualquier computadora o celular con el mismo enlace y los cambios se ven al instante en todas.

- La conexión está en `js/config.js`. Si se deja vacía, la app vuelve al modo local (datos solo en el navegador, usuarios con PIN).
- La estructura de la base está en `supabase/esquema.sql` (ya ejecutada).
- **Primer ingreso:** la primera cuenta que se crea queda como **Administrativo**.
- **Sumar un cajero o vendedor:** pasale el enlace, que toque *"¿Sos nuevo? Crear cuenta"*. Su cuenta queda **Pendiente** hasta que el administrativo le asigne el rol en **Usuarios**.
- **Actividad:** pestaña solo para el administrativo con todo lo que hizo cada usuario (ventas, cobros, movimientos de caja, cierres, cambios de productos, ingresos y salidas).
- Arriba a la derecha se ve si los cambios están **Guardados en la nube**.

## Usuarios (modo local)

Al abrir la app se elige quién ingresa y se pone el PIN:

| Usuario | PIN inicial | Puede |
|---|---|---|
| **Administrativo** | `1234` | Todo: configuración, datos de la empresa, usuarios, productos y precios, compras, ajustes de stock y de caja, anular y eliminar ventas, ver costos. |
| **Vendedor / Cajero** | `0000` | Vender, ver el detalle e imprimir tickets, clientes, presupuestos, caja (recibos, pagos, gastos) y **cierre diario**. Productos y stock solo lectura. |

⚠️ **Cambiá los PIN apenas empieces a usarla** (menú del usuario → Usuarios). Como no hay servidor, el PIN sirve para separar funciones en el local, no es una protección fuerte.

## Caja y cierre diario

- **Actual** (selector de la barra inferior) muestra solo los movimientos desde el último cierre.
- **Recibo**: cobro a un cliente con cuenta corriente. **Pago**: pago a proveedor.
- **Operaciones**: Cierre de Caja, Listado de Cierres, transferencias internas, ajustes, aportes de socios, fondo a rendir, adelantos de sueldo, sueldos y gastos.
- **Cierre de Caja**: muestra el último cierre, los saldos actuales, permite poner a 0 cada medio de pago, controlar el efectivo contado (marca faltante o sobrante) e imprime el resumen del día.

## Ticket

Al tocar una venta se abre el **Detalle Venta** (General, Entregas, + Info, Costos). Desde ahí: Imprimir ticket (80 mm o 58 mm, 1 o 2 copias), Vale de Cambio, Copiar, enviar por WhatsApp, Anular y Eliminar (solo administrativo). Los datos del ticket (razón social, teléfono, dirección, mensaje al pie) se cargan en **Mi Empresa**.

## Funciones principales

- Búsqueda en tiempo real, ordenamiento por cualquier columna (clic en el título), paginado de 50 filas.
- Filtros por módulo (ícono del embudo) con etiquetas de filtros activos.
- **Alta Venta** (botón + o *Venta Rápida* en Ventas): buscador de clientes y productos, cálculo en vivo de Gravado, IVA 21 %, IVA 10,5 %, Exento, percepciones y recargo. Al aceptar:
  - se crea la venta en **Ventas**,
  - se registra el movimiento en **Caja** (en Cuenta Corriente se suma al saldo del cliente),
  - se descuenta el **stock** y queda el movimiento en **Stock**.
- Anular venta, registrar cobros, ver cuenta corriente, ajustar stock, actualizar precios por porcentaje, exportar a CSV (Excel), imprimir.
- Panel de estadísticas (botón celeste arriba al centro) y panel de notificaciones (pestaña celeste a la derecha).
- Tamaño de letra de las tablas con el botón **AA** (12 / 14 / 16 px).

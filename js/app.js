/* Reemplaza a includes/auth.php, includes/header.php y la conexión a MySQL.
   Todo corre en el navegador: no hay servidor ni base de datos. */
const Casa = (() => {
  const CLAVE_DATOS = 'casa_ramirez_datos';
  const CLAVE_SESION = 'casa_ramirez_sesion';

  // ---- Utilidades ----
  const e = t => String(t ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const dinero = n => '$ ' + Number(n).toLocaleString('es-AR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const num = v => parseFloat(String(v).trim().replace(',', '.')) || 0;

  // ---- "Base de datos" (localStorage, con respaldo en memoria) ----
  let memoria = null;
  function datos() {
    if (memoria) return memoria;
    try {
      const g = localStorage.getItem(CLAVE_DATOS);
      if (g) { memoria = JSON.parse(g); return memoria; }
    } catch (x) {}
    memoria = JSON.parse(JSON.stringify(DATOS_INICIALES));
    return memoria;
  }
  function guardar() { try { localStorage.setItem(CLAVE_DATOS, JSON.stringify(datos())); } catch (x) {} }
  function restaurar() { memoria = null; try { localStorage.removeItem(CLAVE_DATOS); } catch (x) {} }

  // ---- Sesión ----
  function sesion() { try { return JSON.parse(sessionStorage.getItem(CLAVE_SESION)); } catch (x) { return null; } }
  function iniciar(usuario, clave) {
    const u = datos().usuarios.find(x => x.usuario === usuario && x.clave === clave);
    if (!u) return false;
    try { sessionStorage.setItem(CLAVE_SESION, JSON.stringify(u)); } catch (x) {}
    return true;
  }
  function cerrar() { try { sessionStorage.removeItem(CLAVE_SESION); } catch (x) {} location.href = 'login.html'; }
  function requerirLogin() {
    const s = sesion();
    if (!s) { location.href = 'login.html'; return null; }
    return s;
  }

  // ---- Estructura de la página (header.php + footer.php) ----
  function pagina(actual, render) {
    const s = requerirLogin();
    if (!s) return;
    document.getElementById('raiz').innerHTML =
      '<div class="layout"><nav class="menu"><h2>Casa Ramírez</h2>' +
      '<a href="index.html" class="' + (actual === 'index' ? 'activo' : '') + '">Inicio</a>' +
      '<a href="productos.html" class="' + (actual === 'productos' ? 'activo' : '') + '">Productos y stock</a>' +
      '<div class="usuario">' + e(s.nombre) + '<br><small>' + e(s.rol) + '</small><br>' +
      '<a href="#" id="salir">Cerrar sesión</a></div></nav>' +
      '<main class="contenido" id="contenido"></main></div>';
    document.getElementById('salir').addEventListener('click', ev => { ev.preventDefault(); cerrar(); });
    render(document.getElementById('contenido'), s);
  }

  // ---- Consultas ----
  const stockDe = (id, suc) => datos().stock.find(s => s.id_producto === id && s.id_sucursal === suc);

  return { e, dinero, num, datos, guardar, restaurar, sesion, iniciar, cerrar, requerirLogin, pagina, stockDe };
})();

/* ============================================================
   auth.js — Indusecc SGC
   Colocar en la raíz junto a login.html y register.html
   Incluir en TODOS los HTML de las 3 carpetas como:
   <script src="../auth.js"></script>   (antes de </body>)
   ============================================================ */

/* Ruta al login desde cualquier subcarpeta (Adminn/, Consultor/, Colaborador-Usuario/) */
var LOGIN_URL = '../login.html';

/* ── Cerrar sesión ── */
function logout()       { sessionStorage.removeItem('sgc_user'); window.location.href = LOGIN_URL; }
function cerrarSesion() { sessionStorage.removeItem('sgc_user'); window.location.href = LOGIN_URL; }

/* ── Conectar botón de Colaborador que no tenía onclick ──
   Busca el botón por texto y le asigna la función en cuanto carga el DOM */
document.addEventListener('DOMContentLoaded', function () {

    /* Colaborador: botón "Cerrar Sesión" sin onclick */
    document.querySelectorAll('button').forEach(function (btn) {
        var txt = btn.textContent.trim();
        if ((txt === 'Cerrar Sesión' || txt === 'Cerrar Sesion') && !btn.getAttribute('onclick')) {
            btn.setAttribute('onclick', 'cerrarSesion()');
        }
    });

});

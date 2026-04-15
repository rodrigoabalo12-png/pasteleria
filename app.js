// ===========================
// app.js — Lógica principal
// ===========================

/**
 * Muestra una notificación tipo toast en pantalla.
 * Llamado desde el botón principal del hero.
 */
function mostrarMensaje() {
  const toast = document.getElementById('toast');
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 3500);
}

// Log de inicio
console.log('✅ app.js cargado correctamente');

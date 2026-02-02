// www/js/app.js

/**
 * Referencias a los contenedores principales (Tarjetas de Auth)
 * Estas secciones se ocultan o muestran según la navegación del usuario.
 */
const loginSec = document.getElementById('login-section');
const registerSec = document.getElementById('register-section');
const forgotSec = document.getElementById('forgot-section');

/**
 * Referencias a los botones y enlaces de navegación interna.
 */
const navLinks = {
    toRegister: document.getElementById('go-to-register'),
    toLogin: document.getElementById('go-to-login'),
    toForgot: document.getElementById('go-to-forgot'),
    backToLogin: document.getElementById('back-to-login')
};

/**
 * Función switchView
 * Oculta las secciones activas y muestra la sección deseada.
 * Incluye un pequeño retraso (timeout) para sincronizarse con las 
 * transiciones de opacidad definidas en el archivo CSS.
 * * @param {HTMLElement} show - La sección que queremos mostrar.
 * @param {HTMLElement} hide1 - Primera sección a ocultar.
 * @param {HTMLElement} hide2 - Segunda sección a ocultar.
 */
function switchView(show, hide1, hide2) {
    // Añadimos la clase 'hidden' para iniciar la animación de salida
    hide1.classList.add('hidden');
    hide2.classList.add('hidden');
    
    // Esperamos 250ms para que la transición sea fluida
    setTimeout(() => {
        show.classList.remove('hidden');
    }, 250);
}

/**
 * Event Listeners para la navegación entre formularios.
 * Prevenimos el comportamiento por defecto de los enlaces (<a>) para 
 * manejar la navegación internamente sin recargar la página.
 */

// Navegar hacia el Registro
if (navLinks.toRegister) {
    navLinks.toRegister.addEventListener('click', (e) => { 
        e.preventDefault(); 
        switchView(registerSec, loginSec, forgotSec); 
    });
}

// Navegar hacia el Login (desde Registro)
if (navLinks.toLogin) {
    navLinks.toLogin.addEventListener('click', (e) => { 
        e.preventDefault(); 
        switchView(loginSec, registerSec, forgotSec); 
    });
}

// Navegar hacia Recuperar Contraseña
if (navLinks.toForgot) {
    navLinks.toForgot.addEventListener('click', (e) => { 
        e.preventDefault(); 
        switchView(forgotSec, loginSec, registerSec); 
    });
}

// Volver al Login (desde Recuperación)
if (navLinks.backToLogin) {
    navLinks.backToLogin.addEventListener('click', (e) => { 
        e.preventDefault(); 
        switchView(loginSec, registerSec, forgotSec); 
    });
}

/**
 * Función togglePassword
 * Cambia el tipo de input entre 'password' y 'text' para 
 * permitir al usuario ver lo que escribe.
 * * @param {string} inputId - El ID del elemento input que queremos alternar.
 */
function togglePassword(inputId) {
    const input = document.getElementById(inputId);
    if (!input) return;

    // Si es password, lo pasamos a texto; si es texto, lo volvemos password.
    const type = input.getAttribute('type') === 'password' ? 'text' : 'password';
    input.setAttribute('type', type);
}
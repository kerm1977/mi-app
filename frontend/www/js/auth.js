// www/js/auth.js

const API_URL = "http://127.0.0.1:5000";

/**
 * Función genérica para enviar datos al backend
 */
async function sendRequest(endpoint, data) {
    try {
        const response = await fetch(`${API_URL}/${endpoint}`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data)
        });
        return await response.json();
    } catch (error) {
        console.error("Error de conexión:", error);
        return { message: "No se pudo conectar con el servidor backend" };
    }
}

// Manejo del Formulario de REGISTRO
document.getElementById('register-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    const userData = {
        name: document.getElementById('reg-name').value,
        email: document.getElementById('reg-email').value,
        password: document.getElementById('reg-password').value
    };
    
    const result = await sendRequest('register', userData);
    alert(result.message);
    
    if (result.message.includes("éxito") || result.message.includes("correctamente")) {
        document.getElementById('go-to-login').click();
    }
});

// Manejo del Formulario de LOGIN
document.getElementById('login-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    const loginData = {
        email: document.getElementById('login-email').value,
        password: document.getElementById('login-password').value
    };
    
    const result = await sendRequest('login', loginData);
    
    if (result.user) {
        alert("¡Acceso concedido! Bienvenido " + result.user);
    } else {
        alert("Error: " + result.message);
    }
});

// Manejo del Formulario de RECUPERACIÓN
document.getElementById('forgot-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    const data = { email: document.getElementById('forgot-email').value };
    const result = await sendRequest('forgot-password', data);
    alert(result.message);
});
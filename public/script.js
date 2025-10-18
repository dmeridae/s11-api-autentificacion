// Configuración de la API
const API_BASE_URL = 'http://localhost:3000';

// Elementos del DOM
const loginForm = document.getElementById('loginForm');
const messageDiv = document.getElementById('message');
const userInfoDiv = document.getElementById('userInfo');
const userDetailsDiv = document.getElementById('userDetails');
const logoutBtn = document.getElementById('logoutBtn');

// Verificar si hay un token guardado al cargar la página
document.addEventListener('DOMContentLoaded', () => {
    const token = localStorage.getItem('authToken');
    if (token) {
        verifyToken(token);
    }
});

// Función para mostrar mensajes
function showMessage(text, type) {
    messageDiv.textContent = text;
    messageDiv.className = `message ${type}`;
    messageDiv.style.display = 'block';
    
    // Ocultar mensaje después de 5 segundos
    setTimeout(() => {
        messageDiv.style.display = 'none';
    }, 5000);
}

// Función para mostrar/ocultar loading
function toggleLoading(show) {
    const btnText = document.querySelector('.btn-text');
    const btnLoading = document.querySelector('.btn-loading');
    const loginBtn = document.querySelector('.login-btn');
    
    if (show) {
        btnText.style.display = 'none';
        btnLoading.style.display = 'inline';
        loginBtn.disabled = true;
    } else {
        btnText.style.display = 'inline';
        btnLoading.style.display = 'none';
        loginBtn.disabled = false;
    }
}

// Función para hacer login
async function login(email, password) {
    try {
        const response = await fetch(`${API_BASE_URL}/login`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ email, password })
        });

        const data = await response.json();

        if (data.success) {
            // Guardar token en localStorage
            localStorage.setItem('authToken', data.data.token);
            localStorage.setItem('userData', JSON.stringify(data.data.user));
            
            // Mostrar información del usuario
            showUserInfo(data.data.user);
            showMessage('¡Login exitoso!', 'success');
            
            // Ocultar formulario
            loginForm.style.display = 'none';
            document.querySelector('.demo-credentials').style.display = 'none';
            
        } else {
            showMessage(data.message || 'Error en el login', 'error');
        }
    } catch (error) {
        console.error('Error:', error);
        showMessage('Error de conexión con el servidor', 'error');
    }
}

// Función para verificar token
async function verifyToken(token) {
    try {
        const response = await fetch(`${API_BASE_URL}/verify`, {
            method: 'GET',
            headers: {
                'Authorization': `Bearer ${token}`
            }
        });

        const data = await response.json();

        if (data.success) {
            // Token válido, mostrar información del usuario
            const userData = JSON.parse(localStorage.getItem('userData'));
            showUserInfo(userData);
            loginForm.style.display = 'none';
            document.querySelector('.demo-credentials').style.display = 'none';
        } else {
            // Token inválido, limpiar localStorage
            localStorage.removeItem('authToken');
            localStorage.removeItem('userData');
        }
    } catch (error) {
        console.error('Error verificando token:', error);
        localStorage.removeItem('authToken');
        localStorage.removeItem('userData');
    }
}

// Función para mostrar información del usuario
function showUserInfo(user) {
    userDetailsDiv.innerHTML = `
        <p><strong>ID:</strong> ${user.id}</p>
        <p><strong>Nombre:</strong> ${user.name}</p>
        <p><strong>Email:</strong> ${user.email}</p>
        <p><strong>Token:</strong> ${localStorage.getItem('authToken').substring(0, 20)}...</p>
    `;
    userInfoDiv.style.display = 'block';
}

// Función para logout
function logout() {
    localStorage.removeItem('authToken');
    localStorage.removeItem('userData');
    userInfoDiv.style.display = 'none';
    loginForm.style.display = 'block';
    document.querySelector('.demo-credentials').style.display = 'block';
    showMessage('Sesión cerrada correctamente', 'success');
}

// Event listener para el formulario de login
loginForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    
    if (!email || !password) {
        showMessage('Por favor, completa todos los campos', 'error');
        return;
    }
    
    toggleLoading(true);
    await login(email, password);
    toggleLoading(false);
});

// Event listener para el botón de logout
logoutBtn.addEventListener('click', logout);

// Función para probar la API (opcional - para desarrollo)
window.testAPI = async function() {
    try {
        const response = await fetch(`${API_BASE_URL}/login`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ 
                email: 'admin@test.com', 
                password: 'password' 
            })
        });
        
        const data = await response.json();
        console.log('Respuesta de la API:', data);
        return data;
    } catch (error) {
        console.error('Error probando API:', error);
    }
};

// Mostrar información de debug en consola
console.log('🚀 Aplicación de Login iniciada');
console.log('📡 API Base URL:', API_BASE_URL);
console.log('🔑 Para probar la API, ejecuta: testAPI()');

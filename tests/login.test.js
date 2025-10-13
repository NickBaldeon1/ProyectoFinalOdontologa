// Archivo: tests/login.test.js

// Mock de sessionStorage para un entorno de prueba simple (sin un navegador real)
const sessionStorageMock = (() => {
    let store = {};
    return {
        getItem: (key) => store[key] || null,
        setItem: (key, value) => {
            store[key] = value.toString();
        },
        clear: () => {
            store = {};
        }
    };
})();

// Simulación de la función de login para probar la lógica de autenticación
function testLogin(username, password) {
    console.log(`Probando con usuario: "${username}" y contraseña: "${password}"`);

    // Lógica de autenticación extraída de js/login.js
    if (username === 'dra.keyla' && password === 'baldeon') {
        sessionStorageMock.setItem('isLoggedIn', 'true');
        sessionStorageMock.setItem('username', 'Dr. Keyla Kely');
        console.log('✅ Éxito: Inicio de sesión correcto.');
        return true;
    } else {
        console.log('❌ Error: Credenciales incorrectas.');
        return false;
    }
}

// --- Casos de Prueba ---

console.log('--- Iniciando Pruebas de Autenticación ---');

// 1. Prueba con credenciales correctas
const resultado1 = testLogin('dra.keyla', 'baldeon');
if (resultado1 && sessionStorageMock.getItem('isLoggedIn') === 'true') {
    console.log('✔️ Prueba 1 Pasada: La sesión se ha guardado correctamente.\n');
} else {
    console.log('🔥 Prueba 1 Fallida.\n');
}

// Limpiar la sesión para la siguiente prueba
sessionStorageMock.clear();

// 2. Prueba con contraseña incorrecta
const resultado2 = testLogin('dra.keyla', 'contraseñaincorrecta');
if (!resultado2 && sessionStorageMock.getItem('isLoggedIn') === null) {
    console.log('✔️ Prueba 2 Pasada: El inicio de sesión fue denegado como se esperaba.\n');
} else {
    console.log('🔥 Prueba 2 Fallida.\n');
}

// 3. Prueba con usuario incorrecto
const resultado3 = testLogin('usuario.incorrecto', 'baldeon');
if (!resultado3 && sessionStorageMock.getItem('isLoggedIn') === null) {
    console.log('✔️ Prueba 3 Pasada: El inicio de sesión fue denegado como se esperaba.\n');
} else {
    console.log('🔥 Prueba 3 Fallida.\n');
}

// 4. Prueba con ambos campos incorrectos
const resultado4 = testLogin('usuario.incorrecto', 'contraseñaincorrecta');
if (!resultado4 && sessionStorageMock.getItem('isLoggedIn') === null) {
    console.log('✔️ Prueba 4 Pasada: El inicio de sesión fue denegado como se esperaba.\n');
} else {
    console.log('🔥 Prueba 4 Fallida.\n');
}

console.log('--- Pruebas de Autenticación Completadas ---');

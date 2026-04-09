// Filtro de Datos: 

function filtrarNumeros(lista, callback) {
    const resultado = [];
    for (let i = 0; i < lista.length; i++) {
        // Ejecutamos el callback para cada número
        if (callback(lista[i])) {
            resultado.push(lista[i]);
        }
    }
    return resultado;
}


function ejecutarEjemplo() {
    const numeros = [1, 56,38,58,273,7];
    const display = document.getElementById('resultado');

    // Callback para PARES
    const esPar = (num) => num % 2 === 0;
    
    // Callback para IMPARES
    const esImpar = (num) => num % 2 !== 0;

    const pares = filtrarNumeros(numeros, esPar);
    const impares = filtrarNumeros(numeros, esImpar);

    display.innerHTML = `
        <p><strong>Original:</strong> ${numeros.join(', ')}</p>
        <p><strong>Pares:</strong> ${pares.join(', ')}</p>
        <p><strong>Impares:</strong> ${impares.join(', ')}</p>
    `;
}

// Simulador de Descarga

function descargarArchivo(nombreArchivo, alTerminar) {
    console.log(`Iniciando la descarga de: ${nombreArchivo}...`);
    
    // setTimeout simula una espera (en este caso, 2 segundos)
    setTimeout(() => {
        const mensaje = `¡Descarga de "${nombreArchivo}" finalizada con éxito!`;
        
        // Ejecutamos el callback pasando el mensaje resultante
        alTerminar(mensaje);
    }, 2000); 
}

// Función para conectar la lógica con la interfaz HTML
function iniciarSimulacion() {
    const status = document.getElementById('status-descarga');
    status.innerText = "Descargando... por favor espera 2 segundos.";
    
    descargarArchivo("reporte_anual.pdf", (resultado) => {
        // Este es el bloque de código que se ejecuta tras los 2 segundos
        status.innerText = resultado;
        status.style.color = "green";
        console.log(resultado);
    });
}

// Procesador de Textos
function procesarFrase(frase, callback) {
    // Simplemente ejecutamos el callback pasándole la frase original
    return callback(frase);
}

// Función para interactuar con la interfaz
function ejecutarTransformacion() {
    const textoInput = document.getElementById('fraseInput').value;
    const zonaResultado = document.getElementById('resultadoFrase');

    if (!textoInput) {
        zonaResultado.innerText = "Por favor, escribe algo primero.";
        return;
    }

    // Definimos diferentes callbacks
    const aMayusculas = (t) => t.toUpperCase();
    const contarPalabras = (t) => t.trim().split(/\s+/).length + " palabras";
    const revertirTexto = (t) => t.split("").reverse().join("");

    // Ejecutamos la misma función con distintos comportamientos
    const r1 = procesarFrase(textoInput, aMayusculas);
    const r2 = procesarFrase(textoInput, contarPalabras);
    const r3 = procesarFrase(textoInput, revertirTexto);

    zonaResultado.innerHTML = `
        <p><strong>Mayúsculas:</strong> ${r1}</p>
        <p><strong>Conteo:</strong> ${r2}</p>
        <p><strong>Al revés:</strong> ${r3}</p>
    `;
}

// Validación de Usuario
function login(usuario, password, onSuccess, onError) {
    console.log(`Intentando iniciar sesión para: ${usuario}...`);

    // Simulamos una validación simple
    if (password === "1234") {
        onSuccess(`¡Bienvenido de nuevo, ${usuario}!`);
    } else {
        onError("Error: La contraseña es incorrecta. Inténtalo de nuevo.");
    }
}

// Función para conectar con el HTML
function intentarLogin() {
    const user = document.getElementById('userInput').value;
    const pass = document.getElementById('passInput').value;
    const feedback = document.getElementById('loginFeedback');

    // Llamamos a login pasando dos funciones anónimas como callbacks
    login(
        user, 
        pass, 
        (mensaje) => {
            // Este es el callback onSuccess
            feedback.innerText = mensaje;
            feedback.style.color = "green";
        }, 
        (error) => {
            // Este es el callback onError
            feedback.innerText = error;
            feedback.style.color = "red";
        }
    );
}

// Temporizador Personalizado
class Reloj {
    constructor() {
        this.intervalo = null;
        this.segundosTranscurridos = 0; // <-- Unido aquí
    }

    iniciar(callback) {
        if (this.intervalo) return;

        this.intervalo = setInterval(() => {
            this.segundosTranscurridos++; // <-- Y unido aquí
            callback(this.segundosTranscurridos);
        }, 1000);
    }

    detener() {
        clearInterval(this.intervalo);
        this.intervalo = null;
    }
}

// Instanciamos el reloj
const miReloj = new Reloj();

function manejarInicio() {
    const display = document.getElementById('tiempo');
    
    miReloj.iniciar((segundos) => {
        // Este es nuestro callback: decide qué hacer con los segundos
        display.innerText = `Tiempo transcurrido: ${segundos}s`;
        
        // Efecto visual: cambiar color cada 5 segundos
        if (segundos % 5 === 0) {
            display.style.color = "orange";
        } else {
            display.style.color = "black";
        }
    });
}

function manejarFin() {
    miReloj.detener();
}
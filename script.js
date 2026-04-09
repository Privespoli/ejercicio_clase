// Filtro de Datos: 

function filtrarNumeros(lista, callback) {
    const resultado = [];
    for (let i = 0; i < lista.length; i++) {
        if (callback(lista[i])) {
            resultado.push(lista[i]);
        }
    }
    return resultado;
}


function ejecutarEjemplo() {
    const numeros = [1, 56,38,58,273,7];
    const display = document.getElementById('resultado');

    const esPar = (num) => num % 2 === 0;
    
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
    
    setTimeout(() => {
        const mensaje = `¡Descarga de "${nombreArchivo}" finalizada con éxito!`;
        
        alTerminar(mensaje);
    }, 3000); 
}
function iniciarSimulacion() {
    const status = document.getElementById('status-descarga');
    status.innerText = "Ya voy... espera 3 segundos.";
    
    descargarArchivo("pdf_que_no_es_pdf.pdf", (resultado) => {
        status.innerText = resultado;
        status.style.color = "green";
        console.log(resultado);
    });
}

// Procesador de Textos
function procesarFrase(frase, callback) {
    return callback(frase);
}

function ejecutarTransformacion() {
    const textoInput = document.getElementById('fraseInput').value;
    const zonaResultado = document.getElementById('resultadoFrase');

    if (!textoInput) {
        zonaResultado.innerText = "Por favor, escribe algo primero.";
        return;
    }

    const aMayusculas = (t) => t.toUpperCase();
    const contarPalabras = (t) => t.trim().split(/\s+/).length + " palabras";
    const revertirTexto = (t) => t.split("").reverse().join("");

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

    if (password === "1234") {
        onSuccess(`Bienvenido ${usuario}!`);
    } else {
        onError("Olvidaste la contraseña...ya nada");
    }
}

// Función para conectar con el HTML
function intentarLogin() {
    const user = document.getElementById('userInput').value;
    const pass = document.getElementById('passInput').value;
    const feedback = document.getElementById('loginFeedback');

    login(
        user, 
        pass, 
        (mensaje) => {
            feedback.innerText = mensaje;
            feedback.style.color = "green";
        }, 
        (error) => {

            feedback.innerText = error;
            feedback.style.color = "red";
        }
    );
}

// Temporizador Personalizado
class Reloj {
    constructor() {
        this.intervalo = null;
        this.segundosTranscurridos = 0; 
    }

    iniciar(callback) {
        if (this.intervalo) return;

        this.intervalo = setInterval(() => {
            this.segundosTranscurridos++; 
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
 
        display.innerText = `Tiempo transcurrido: ${segundos}s`;
        
       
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
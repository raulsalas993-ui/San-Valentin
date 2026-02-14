// --- CONFIGURACIÓN ---
// Ajusta TU fecha de inicio aquí
const startDate = new Date(2024, 11, 1); 

const textLines = [
    "Si pudiera elegir un lugar seguro,",
    "sería a tu lado.",
    "Cuanto más tiempo estoy contigo",
    "más te amo.",
    "❤️",
    "¡Te Amo Mucho Mi Angelita! "
];

// --- REFERENCIAS DOM ---
const cardContainer = document.getElementById('cardContainer');
const startBtn = document.getElementById('startBtn');
const mainContent = document.getElementById('mainContent');
const trunkImg = document.getElementById('trunkImg'); // Referencia a la imagen
const leavesContainer = document.getElementById('leavesContainer');
const typewriterText = document.getElementById('typewriterText');
const timerElement = document.getElementById('timer');
const timerArea = document.getElementById('timerArea');
const fallingLeavesLayer = document.getElementById('fallingLeavesLayer');

// --- SECUENCIA PRINCIPAL ---
startBtn.addEventListener('click', () => {
    // 1. Cae la semilla
    startBtn.classList.add('fall');
    
    setTimeout(() => {
        // 2. Preparar escena (Árbol CENTRADO inicialmente)
        startBtn.style.display = 'none';
        mainContent.classList.remove('hidden-opacity');
        document.body.classList.add('show-ground');
        
        // 3. Crecer el TRONCO (Imagen)
        setTimeout(() => {
            trunkImg.classList.add('grown');
        }, 100);

        // 4. Florecer (DENSIDAD EXTREMA) - Árbol sigue en el centro
        setTimeout(() => {
            createUltraDenseCrown();
        }, 3000); // Espera a que el tronco crezca

        // 5. MOVIMIENTO FINAL: El árbol se va a la derecha, texto aparece a la izquierda
        setTimeout(() => {
            // Esta clase activa el cambio de layout en CSS
            cardContainer.classList.add('final-layout');
            
            // Iniciar textos y efectos
            setTimeout(() => {
                 // --- CORRECCIÓN AQUÍ: Se llama sin argumentos ---
                 typeWriter(); 
                 timerArea.classList.remove('hidden-opacity');
                 setInterval(updateTimer, 1000);
                 startFallingLeavesEffect();
            }, 4000); // Un segundo después de que empiece a moverse

        }, 5500); // Tiempo para que florezca completo antes de moverse

    }, 1000);
});

// --- FUNCIONES ---

// Crear copa SÚPER DENSA
function createUltraDenseCrown() {
    const leafCount = 2500; // ¡1000 CORAZONES! Para que no haya huecos
    
    for (let i = 0; i < leafCount; i++) {
        const leaf = document.createElement('div');
        leaf.classList.add('leaf');
        leaf.innerHTML = '❤';
        
        const t = Math.random() * Math.PI * 2;
        // Usamos raíz cúbica para concentrar más hojas en el centro y tapar huecos
        const r = Math.pow(Math.random(), 1/3); 
        const scale = 11 * r; // Escala ligeramente ajustada

        const x = 16 * Math.pow(Math.sin(t), 3) * scale;
        const y = -(13 * Math.cos(t) - 5 * Math.cos(2*t) - 2 * Math.cos(3*t) - Math.cos(4*t)) * scale;

        leaf.style.left = `${x}px`;
        // Ajusta este valor (-100px) si la copa queda muy arriba o abajo de tus ramas
        leaf.style.top = `${y - 100}px`; 
        
        // Paleta de colores más rica (rojos, fucsias, rosas)
        const colors = ['#b71c1c', '#d32f2f', '#e91e63', '#ec407a', '#f48fb1', '#ffcdd2'];
        leaf.style.color = colors[Math.floor(Math.random() * colors.length)];
        
        // Tamaños muy variados para llenar espacios
        leaf.style.fontSize = `${Math.random() * 18 + 10}px`; 
        
        // Aparición rápida y caótica
        leaf.style.animationDelay = `${Math.random() * 2.5}s`;
        
        leavesContainer.appendChild(leaf);
    }
}

// Efecto de hojas cayendo
function startFallingLeavesEffect() {
    setInterval(() => {
        const leaf = document.createElement('div');
        leaf.classList.add('falling-leaf');
        leaf.innerHTML = '❤';
        // Salen de la parte superior derecha
        leaf.style.right = `${Math.random() * 300 - 50}px`;
        leaf.style.top = `60px`;
        
        const colors = ['#d32f2f', '#e91e63', '#c62828'];
        leaf.style.color = colors[Math.floor(Math.random() * colors.length)];
        leaf.style.fontSize = `${Math.random() * 10 + 12}px`;
        leaf.style.animationDuration = `${Math.random() * 2 + 4}s`;
        
        fallingLeavesLayer.appendChild(leaf);
        setTimeout(() => { leaf.remove() }, 4000);
    }, 600);
}

// Función Máquina de Escribir (ADAPTADA PARA MÚLTIPLES LÍNEAS)
let lineIndex = 0;
let charIndex = 0;

function typeWriter() {
    if (lineIndex < textLines.length) {
        const currentLine = textLines[lineIndex];
        
        if (charIndex < currentLine.length) {
            typewriterText.innerHTML += currentLine.charAt(charIndex);
            charIndex++;
            setTimeout(typeWriter, 50); // Velocidad de escritura
        } else {
            // Terminó la línea, agregamos salto y pasamos a la siguiente
            typewriterText.innerHTML += "<br>"; 
            lineIndex++;
            charIndex = 0;
            setTimeout(typeWriter, 500); // Pausa entre líneas
        }
    }
}

// Contador
function updateTimer() {
    const now = new Date();
    const diff = now - startDate;
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((diff / 1000 / 60) % 60);
    const seconds = Math.floor((diff / 1000) % 60);
    timerElement.innerText = `${days} días ${hours.toString().padStart(2,'0')} horas ${minutes.toString().padStart(2,'0')} minutos ${seconds.toString().padStart(2,'0')} segundos`;
}
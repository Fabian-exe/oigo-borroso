// Lógica principal del juego de dibujo sonoro
// Requiere Tone.js y PS.js cargados desde CDN

// Configuración del canvas de dibujo
const CANVAS_WIDTH = 512;
const CANVAS_HEIGHT = 256;
let isDrawing = false;
let lastX = 0;
let lastY = 0;

document.addEventListener("DOMContentLoaded", () => {
    const canvas = document.getElementById("drawCanvas");
    const ctx = canvas.getContext("2d");
    ctx.lineWidth = 3;
    ctx.strokeStyle = "#00eaff";
    ctx.lineCap = "round";

    document.getElementById("startAudioBtn").onclick = async () => {
        await Tone.start();
        document.getElementById("startAudioBtn").disabled = true;
        document.getElementById("startAudioBtn").innerText = "Audio iniciado";
    };

    canvas.addEventListener("mousedown", (e) => {
        isDrawing = true;
        [lastX, lastY] = getCanvasCoords(e, canvas);
    });

    canvas.addEventListener("mousemove", (e) => {
        if (!isDrawing) return;
        const [x, y] = getCanvasCoords(e, canvas);
        ctx.beginPath();
        ctx.moveTo(lastX, lastY);
        ctx.lineTo(x, y);
        ctx.stroke();
        handleDraw(x, y);
        [lastX, lastY] = [x, y];
    });

    canvas.addEventListener("mouseup", () => {
        isDrawing = false;
    });
    canvas.addEventListener("mouseleave", () => {
        isDrawing = false;
    });

    document.getElementById("clearBtn").onclick = () => {
        ctx.clearRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);
    };
});

function getCanvasCoords(e, canvas) {
    const rect = canvas.getBoundingClientRect();
    return [
        Math.round((e.clientX - rect.left)),
        Math.round((e.clientY - rect.top))
    ];
}

// Inicializar Tone.js
const synth = new Tone.Synth().toDestination();

// Función para manejar el trazo y reproducir sonido
function handleDraw(x, y) {
    // Normalizar coordenadas
    const normY = 1 - y / (CANVAS_HEIGHT - 1); // Arriba = 1, abajo = 0
    const normX = x / (CANVAS_WIDTH - 1);      // Izquierda = 0, derecha = 1

    // Calcular frecuencia (más arriba y más a la derecha = más agudo)
    // Rango: 220 Hz (grave) a 1760 Hz (agudo)
    const minFreq = 220;
    const maxFreq = 1760;
    const freq = minFreq + (maxFreq - minFreq) * ((normY + normX) / 2);

    // Reproducir nota corta
    synth.triggerAttackRelease(freq, "8n");
}

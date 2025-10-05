// declaramos las variables necesarias
let timer;
let hours = 0;
let minutes = 0;
let seconds = 0;
let isRunning = false;
const timerDisplay = document.getElementById("timer");

// función para actualizar el display del temporizador
function updateDisplay() {
    const h = String(hours).padStart(2, '0');
    const m = String(minutes).padStart(2, '0');
    const s = String(seconds).padStart(2, '0');
    timerDisplay.textContent = `${h}:${m}:${s}`;
}

// función para iniciar el temporizador
function startTimer() {
    if (!isRunning) {
        isRunning = true;
        timer = setInterval(() => {
            seconds++;
            if (seconds === 60) {
                seconds = 0;
                minutes++;
            }
            if (minutes === 60) {
                minutes = 0;
                hours++;
            }
            updateDisplay();
        }, 1000);
    }
}

// función para pausar el temporizador
function pauseTimer() {
    if (isRunning) {
        clearInterval(timer);
        isRunning = false;
    }
}

// función para reiniciar el temporizador
function resetTimer() {
    clearInterval(timer);
    isRunning = false;
    hours = 0;
    minutes = 0;
    seconds = 0;
    updateDisplay();
}
// asignar eventos a los botones
document.getElementById("start").addEventListener("click", startTimer);
document.getElementById("pause").addEventListener("click", pauseTimer);
document.getElementById("reset").addEventListener("click", resetTimer);
// inicializar el display
updateDisplay();


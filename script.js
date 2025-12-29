const display = document.getElementById("display");
const startPauseBtn = document.getElementById("startPause");
const lapBtn = document.getElementById("lapBtn");
const resetBtn = document.getElementById("resetBtn");
const lapsList = document.getElementById("laps");

let startTime = 0;
let elapsed = 0;
let timerInterval = null;
let running = false;
let lapCount = 0;

// Format function to show ms
function formatTime(time) {
    const ms = time % 1000;
    const totalSeconds = Math.floor(time / 1000);
    const seconds = totalSeconds % 60;
    const minutes = Math.floor(totalSeconds / 60) % 60;
    const hours = Math.floor(totalSeconds / 3600);

    const pad = (num, size) => String(num).padStart(size, "0");

    return `${pad(hours, 2)}:${pad(minutes, 2)}:${pad(seconds, 2)}.${pad(ms, 3)}`;
}

// Update display while running
function updateDisplay() {
    const now = Date.now();
    const diff = now - startTime + elapsed;
    display.textContent = formatTime(diff);
}

// Start or Pause toggle
startPauseBtn.addEventListener("click", () => {
    if (!running) {
        running = true;
        startTime = Date.now();
        timerInterval = setInterval(updateDisplay, 10);
        startPauseBtn.textContent = "Pause";
        lapBtn.disabled = false;
        resetBtn.disabled = false;
    } else {
        running = false;
        clearInterval(timerInterval);
        elapsed += Date.now() - startTime;
        startPauseBtn.textContent = "Start";
    }
});

// Record lap
lapBtn.addEventListener("click", () => {
    lapCount++;
    const lapTime = display.textContent;
    const li = document.createElement("li");
    li.textContent = `Lap ${lapCount}: ${lapTime}`;
    lapsList.appendChild(li);
});

// Reset stopwatch
resetBtn.addEventListener("click", () => {
    clearInterval(timerInterval);
    running = false;
    startTime = 0;
    elapsed = 0;
    display.textContent = "00:00:00.000";
    startPauseBtn.textContent = "Start";
    lapBtn.disabled = true;
    resetBtn.disabled = true;
    lapCount = 0;
    lapsList.innerHTML = "";
});

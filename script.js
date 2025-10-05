let timer;
let milliseconds = 0;
let seconds = 0,
  minutes = 0,
  hours = 0;
let isRunning = false;

const display = document.getElementById("display");
const startButton = document.getElementById("start");
const stopButton = document.getElementById("stop");
const resetButton = document.getElementById("reset");

// Format time as 00:00:00
function formatTime(unit) {
  return unit < 10 ? "0" + unit : unit;
}

function updateDisplay() {
  display.textContent = `${formatTime(hours)}:${formatTime(
    minutes
  )}:${formatTime(seconds)}.${milliseconds.toString().padStart(3, "0")}`;
}

function startTimer() {
  if (!isRunning) {
    isRunning = true;
    timer = setInterval(() => {
      // milliseconds logic
      milliseconds += 10;

      if (milliseconds === 1000) {
        // ✅ 1000ms = 1s
        milliseconds = 0;
        seconds++;
      }

      if (seconds === 60) {
        seconds = 0;
        minutes++;
      }

      if (minutes === 60) {
        minutes = 0;
        hours++;
      }
      updateDisplay();
    }, 10); // update every 10 milliseconds
  }
}

function stopTimer() {
  clearInterval(timer);
  isRunning = false;
}

function resetTimer() {
  clearInterval(timer);
  isRunning = false;
  milliseconds = 0;
  seconds = 0;
  minutes = 0;
  hours = 0;
  updateDisplay();
}

//Event Listeners
startButton.addEventListener("click", startTimer);
stopButton.addEventListener("click", stopTimer);
resetButton.addEventListener("click", resetTimer);

// Initialize display
updateDisplay();

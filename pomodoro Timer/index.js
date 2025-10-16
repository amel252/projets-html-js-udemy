var startEl = document.getElementById("start");
var stopEl = document.getElementById("stop");
var resetEl = document.getElementById("reset");
var timerEl = document.getElementById("timer");

let interval;
let timeLeft = 1500; // equivalent de 25 min

//formater nos numeros sur chréno avec toString et padStart, 0 au cas des seconds moins d'une minute
function updateTimer() {
    let minutes = Math.floor(timeLeft / 60);
    let seconds = timeLeft % 60;
    let formatTime = `${minutes.toString().padStart(2, "0")}: ${seconds
        .toString()
        .padStart(2, "0")}`;
    timerEl.innerHTML = formatTime;
}

function debutChreno() {
    interval = setInterval(() => {
        timeLeft--;
        updateTimer();
        // quand on arrive a 0 tout s'arrete
        if (timeLeft === 0) {
            clearInterval(interval);
            alert("time is up ");
            timeLeft = 1500;
        }
    }, 1000);
}
// arreter le chrono
function arretChreno() {
    clearInterval(interval);
}
function resetChreno() {
    clearInterval(interval);
    timeLeft = 1500;
    updateTimer();
}
function timerEl() {
    console.log("timer");
}
startEl.addEventListener("click", debutChreno);
stopEl.addEventListener("click", arretChreno);
resetEl.addEventListener("click", resetChreno);
timerEl.addEventListener("click", changeChreno);

const timerEl = document.getElementById("timer");
const startbtnEl = document.getElementById("start");
const stopbtnEl = document.getElementById("stop");
const resetbtnEl = document.getElementById("reset");

startbtnEl.addEventListener("click", startTimer);
stopbtnEl.addEventListener("click", stopTimer);
resetbtnEl.addEventListener("click", resetTimer);

let startTime = 0;
let elapsedTime = 0;
let timerInterval;

function startTimer() {
    startTime = Date.now() - elapsedTime;
    timerInterval = setInterval(() => {
        elapsedTime = Date.now() - startTime;
        timerEl.textContent = formatTime(elapsedTime);
    }, 10); // Mise à jour toutes les 10ms
    startbtnEl.disabled = true;
    stopbtnEl.disabled = false;
    resetbtnEl.disabled = false;
}
// dans cette etape on aura des chiffres qui défile chaque 10 mm , on doit formater elapedTime , on crée une function

function formatTime(elapsedTime) {
    // Calculer les minutes, secondes, et millisecondes
    const minutes = Math.floor(elapsedTime / 60000); // 1 minute = 60000 ms
    const seconds = Math.floor((elapsedTime % 60000) / 1000); // Restant des secondes
    const milliseconds = Math.floor((elapsedTime % 1000) / 10); // On garde les ms au dixième

    // Retourner une chaîne formatée avec les zéros en tête si nécessaire
    return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(
        2,
        "0"
    )}:${String(milliseconds).padStart(2, "0")}`;
    // padStart : Assure que chaque unité a toujours deux chiffres (par exemple, 03 au lieu de 3).
}

function stopTimer() {
    clearInterval(timerInterval); // arreter le chrono
    startbtnEl.disabled = false;
    stopbtnEl.disabled = true;
    resetbtnEl.disabled = false;
}
function resetTimer() {
    clearInterval(timerInterval);

    elapsedTime = 0;
    timerEl.textContent = "00:00:00"; // formater le chrono
    startbtnEl.disabled = false;
    stopbtnEl.disabled = false;
    resetbtnEl.disabled = true; // on appuie ca devient clair
}

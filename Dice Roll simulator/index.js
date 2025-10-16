const buttonEl = document.getElementById("roll-btn");

const diceEl = document.getElementById("dice");

const rollHistoryEl = document.getElementById('roll-history');

let historyList = [];
// création d'une function pour faire des nombre entre 0 et 6 avec math.floor sans virgule
function rollDice(){
    const rollResult = Math.floor(Math.random() * 6) + 1;
    const diceFace = getDiceFace(rollResult);
    // Pour que le dice change on fait ça :
    diceEl.innerHTML = diceFace;
    historyList.push(rollResult)
    updateRollHistory();
}
function updateRollHistory(){
    rollHistoryEl.innerHTML = "";
    for(let i = 0; i<historyList.length; i ++){
        const listItem = document.createElement("li")
        listItem.innerHTML = `Roll ${i + 1}:<span>${getDiceFace(historyList[i])}</span>`;
        rollHistoryEl.appendChild(listItem)
    }
}
    // on change la face de notre dice avec le resultat obtenu
function getDiceFace(rollResult) {
    switch (rollResult) {
        case 1:
            return "&#9856;"; // ⚀
        case 2:
            return "&#9857;"; // ⚁
        case 3:
            return "&#9858;"; // ⚂
        case 4:
            return "&#9859;"; // ⚃
        case 5:
            return "&#9860;"; // ⚄
        case 6:
            return "&#9861;"; // ⚅
        default:
            return "Invalid roll"; // Pour gérer les cas non valides
    }
}


buttonEl.addEventListener("click" , ()=>{
    diceEl.classList.add("roll-animation");
    // cette animation se fait une fois , pour qu'elle se repéte on doit faire remove  :
    setTimeout(()=>{
        diceEl.classList.remove("roll-animation") ;
        rollDice();
    }, 1000);

});
//  on récupére les id neccessaires
const btnEl = document.getElementById("btn");
const birthdayEl = document.getElementById("birthday");
const resultEl = document.getElementById("result");

//  faire la fonction
btnEl.addEventListener("click", () => {
    const birthdayValue = birthdayEl.value;
    if (!birthdayValue) {
        resultEl.textContent = "Please enter your birthday date";
        return;
    }
    //  déclaré les dates
    const birthDate = new Date(birthdayValue);
    const today = new Date(); // date d'aujourd'hui

    let age = today.getFullYear() - birthDate.getFullYear();
    const monthDiff = today.getMonth() - birthDate.getMonth();
    const dayDiff = today.getDate() - birthDate.getDate();

    // Si l’anniversaire n’est pas encore passé cette année, on enlève 1
    if (monthDiff < 0 || (monthDiff === 0 && dayDiff < 0)) {
        age--;
    }
    resultEl.textContent = `You are ${age} years old.`;
});

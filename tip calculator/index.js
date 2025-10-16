const btnEl = document.getElementById("calculate")
// 3 - on crée les autres constantes (billInput/ tipInput)
const billInput = document.getElementById("bill")
const tipInput = document.getElementById("tip")
//4 - faire le total const
const totalSpan = document.getElementById("total")



// créer la function pour notre calcul
function calcTotal() {
    const billValue = billInput.value;
    const tipValue = tipInput.value;
    const totalValue = billValue * (1 + tipValue / 100);
    // calcule pour 10%


    totalSpan.innerText = totalValue.toFixed(2);
    // 5-  dans ce cas la la function to fixed va prendre 2 chiffre apres la virgule

    // 1- etape console.log("clicked");
    // on fait cette ligne pour afficher "clicked" pour assurer que la function marche , ca va s'afficher sur la console de notre navigateur
}

btnEl.addEventListener('click', calcTotal)
// avant de commencer le JS
// qu'est ce que le client a besoin ? quand on appuie sur le button
//on doit recuperer les buttons , le texte qui va changer , la logique
// + ca augmente la taille et puis - pour baisser la taille
//alt gr+7 pour avoir les backticks ``

let text = document.querySelector(".text-taille");
let plus = document.querySelector('.plus');
let moins = document.querySelector('.moins');
let infos = document.querySelector('.infos');
console.log(text)
console.log(plus)
console.log(moins)
console.log(infos)
// je créer une variable i ou je stocke la valeur de notre font-size  de base
let i = 14;

let aggrandir = () => {
    i += 1 // ca prend l'ancienne valeur et rajouter un 1
    text.style.fontSize = i + `px`;
    infos.innerText = `Taille actuelle : ${i}px`
}
// plus.addEventListener("click" , aggrandir")

plus.addEventListener("click", () => {
    aggrandir();
})

let reduire = () => {
    i -= 1 // ca prend l'ancienne valeur et rajouter un 1
    text.style.fontSize = i + `px`;
    infos.innerText = `Taille actuelle : ${i}px`
}
moins.addEventListener("click", () => {
    reduire();
})
















// const h1 = document.createElement('h1');
// console.log(h1)

// //h1.innerText = "mon super site" // on peut créer des element sur js


// const createTexte = document.createTextNode('Mon Super site ')
// h1.append(CreateTexte)

// const parent = document.body//JE VEUX INTEGRER L'ENFANT H1 dans le le parent
// parent.append(h1)
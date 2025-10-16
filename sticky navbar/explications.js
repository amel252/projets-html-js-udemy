//  querySelector est une méthode en JavaScript qui permet de sélectionner le premier élément d'un document qui correspond à un sélecteur CSS donné
const element = document.querySelector(selector);

// Sélectionner un élément par ID :
const header = document.querySelector('#monId');

// Sélectionner un élément par classe :
const premierParagraphe = document.querySelector('.maClasse');

// Sélectionner un élément avec un sélecteur plus complexe :
const sousElement = document.querySelector('div > p.texteImportant');
// Premier élément : querySelector ne renvoie que le premier élément correspondant au sélecteur. Si tu veux tous les éléments correspondants, utilise querySelectorAll.
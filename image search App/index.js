const accessKey = "8tpZp6P8QiB-lE6_ZIPgHY-w_ABIQngQhWYZC2SkvJI";
// l'API dans le site unsplash permet d'accéder à des images via leur API
const formEl = document.querySelector("form");
const searchInputEl = document.getElementById("search-input");
const searchResultsEl = document.querySelector(".search-results");
const showMoreButton = document.getElementById("show-more-button");
// 2- on Sélectionne des éléments du DOM
let inputData = "";
let page = 1;
// 3- Déclaration d'une variable pour les données d'entrée(vide), elle sera initialisée pour stocker la valeur saisie par l'utilisateur.

async function searchImages() {
    // ajout du mot clé async =>des opérations asynchrones avec await
    inputData = searchInputEl.value.trim();
    if (!inputData) return; // évite les requêtes vides

    const url = `https://api.unsplash.com/search/photos?page=${page}&query=${inputData}&client_id=${accessKey}`;
    console.log("Fetching:", url);
    // page=${page} : Spécifie la page des résultats de recherche. / query=${inputData} : Le mot-clé de recherche saisi par l'utilisateur. / client_id=${accessKey} : La clé d'accès API nécessaire pour authentifier la requête.
    const response = await fetch(url);
    if (!response.ok) {
        console.error("Erreur API:", response.statusText);
        return;
    }
    //fetch  est utilisée pour envoyer une requête réseau à l'URL construite
    const data = await response.json();
    // Une fois la réponse reçue, elle est convertie en format JSON
    if (page === 1) {
        searchResultsEl.innerHTML = "";
    }
    const results = data.results;
    // pour affiché le résults
    results.forEach((result) => {
        // Crée une card
        const card = document.createElement("div");
        card.classList.add("search-card");
        // crée l'image
        const image = document.createElement("img");
        image.src = result.urls.small;
        image.alt = result.alt_description || "Image";

        card.appendChild(image);
        searchResultsEl.appendChild(card);
    });
}
// Fonction pour la recherche , La fonction searchImages() récupère la valeur saisie dans le champ d'entrée via searchInputEl.value et la stocke dans inputData
formEl.addEventListener("submit", (e) => {
    e.preventDefault();
    // page = 1;

    searchImages();
});
// Un écouteur submit (soumission du formulaire).
// La méthode e.preventDefault() empêche (rechargement de la page)
// Ensuite, la fonction searchImages() est appelée pour traiter la recherche.
showMoreButton.addEventListener("click", () => {
    page++;
    searchImages(); // recharge les images de la page suivante
});

const API_KEY = "458de2c5";
const form = document.querySelector("#search-form");
const input = document.querySelector("#search-input");
const status = document.querySelector("#search-status");
const results = document.querySelector("#search-results");

let page = 1;
let titreActuel = "";
let timer;

const moreButton = document.createElement("button");
moreButton.textContent = "Charger plus de résultats";
moreButton.hidden = true;
results.after(moreButton);

async function rechercher(titre, nouvelleRecherche = true) {
  titre = titre.trim();

  if (!titre) {
    results.replaceChildren();
    moreButton.hidden = true;
    status.textContent = "Écris un titre pour commencer.";
    return;
  }

  if (nouvelleRecherche) {
    page = 1;
    titreActuel = titre;
    results.replaceChildren();
    moreButton.hidden = true;
  }

  status.textContent = "Recherche en cours…";

  try {
    const params = new URLSearchParams({
      apikey: API_KEY,
      s: titreActuel,
      page: String(page)
    });
    const reponse = await fetch(`https://www.omdbapi.com/?${params}`);
    const donnees = await reponse.json();

    if (donnees.Response === "False") {
      status.textContent = donnees.Error || "Aucun film trouvé.";
      return;
    }

    donnees.Search.forEach((film) => {
      const carte = document.createElement("article");
      const titreFilm = document.createElement("h3");
      const lien = document.createElement("a");
      const affiche = document.createElement("img");

      titreFilm.textContent = film.Title;
      lien.href = `movie.html?id=${encodeURIComponent(film.imdbID)}`;
      lien.textContent = "En savoir plus";
      affiche.src = film.Poster !== "N/A" ? film.Poster : "";
      affiche.alt = `Affiche du film ${film.Title}`;

      carte.append(affiche, titreFilm, lien);
      results.append(carte);
    });

    status.textContent = "Résultats pour : " + titreActuel;
    moreButton.hidden = page * 10 >= Number(donnees.totalResults);
  } catch {
    status.textContent = "Impossible de contacter OMDb. Vérifie ta connexion et ta clé API.";
  }
}

input.addEventListener("input", () => {
  clearTimeout(timer);
  timer = setTimeout(() => rechercher(input.value), 400);
});

form.addEventListener("submit", (event) => {
  event.preventDefault();
  clearTimeout(timer);
  rechercher(input.value);
});

moreButton.addEventListener("click", () => {
  page += 1;
  rechercher(titreActuel, false);
});
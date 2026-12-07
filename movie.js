const status = document.querySelector("#movie-status");
const details = document.querySelector("#movie-details");
const afficheParDefaut = "https://placehold.co/300x450?text=Affiche+indisponible";

function creer(balise, texte, classe) {
  const element = document.createElement(balise);
  if (texte) element.textContent = texte;
  if (classe) element.className = classe;
  return element;
}

function creerInfo(libelle, valeur) {
  const ligne = creer("p", "", "movie-fact");
  ligne.append(creer("strong", `${libelle} : `), valeur);
  return ligne;
}

function afficherFilm(film) {
  document.title = `${film.Title} — CinéVillage`;
  details.replaceChildren();

  const afficheUrl = film.Poster && film.Poster !== "N/A" ? film.Poster : afficheParDefaut;
  details.style.setProperty("--poster", `url("${afficheUrl}")`);

  const poster = creer("img", "", "movie-poster");
  poster.src = afficheUrl;
  poster.alt = `Affiche du film ${film.Title}`;
  poster.addEventListener("error", () => { poster.src = afficheParDefaut; }, { once: true });

  const infos = creer("div", "", "movie-info");

  const title = creer("h2", film.Title);

  const meta = [film.Year, film.Runtime, film.Rated]
    .filter((valeur) => valeur && valeur !== "N/A")
    .join(" · ");

  const genres = creer("ul", "", "movie-genres");
  if (film.Genre && film.Genre !== "N/A") {
    film.Genre.split(", ").forEach((genre) => genres.append(creer("li", genre)));
  }

  const plotTitle = creer("h3", "Résumé");
  const plot = creer("p", film.Plot !== "N/A" ? film.Plot : "Résumé non disponible.", "movie-plot");

  const dvdDate = !film.DVD || film.DVD === "N/A"
    ? "Non communiquée"
    : new Date(film.DVD).toLocaleDateString("fr-FR");

  infos.append(
    title,
    creer("p", meta, "movie-meta"),
    genres,
    plotTitle,
    plot,
    creerInfo("Réalisateur", film.Director),
    creerInfo("Acteurs", film.Actors),
    creerInfo("Sortie DVD", dvdDate)
  );

  if (film.Ratings?.length) {
    const ratings = creer("ul", "", "movie-ratings");

    film.Ratings.forEach((rating) => {
      const note = creer("li");
      note.append(creer("strong", rating.Value), creer("span", rating.Source));
      ratings.append(note);
    });

    infos.append(creer("h3", "Notes"), ratings);
  }

  details.append(poster, infos);
}

async function chargerFilm() {
  const id = new URLSearchParams(window.location.search).get("id");

  if (!id) {
    status.textContent = "Aucun film sélectionné.";
    return;
  }

  try {
    const params = new URLSearchParams({
      apikey: API_KEY,
      i: id,
      plot: "full"
    });

    const response = await fetch(`https://www.omdbapi.com/?${params}`);
    const film = await response.json();

    if (film.Response === "False") {
      status.textContent = film.Error || "Film introuvable.";
      return;
    }

    afficherFilm(film);
    status.textContent = "";
  } catch {
    status.textContent = "Erreur de connexion à OMDb. Vérifie ta clé API.";
  }
}

chargerFilm();

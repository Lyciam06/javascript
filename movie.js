const API_KEY = "458de2c5";
const status = document.querySelector("#movie-status");
const details = document.querySelector("#movie-details");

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

    document.title = `${film.Title} — CinéVillage`;
    details.replaceChildren();

    const poster = document.createElement("img");
    poster.src = film.Poster !== "N/A" ? film.Poster : "";
    poster.alt = `Affiche du film ${film.Title}`;

    const title = document.createElement("h2");
    title.textContent = film.Title;

    const genre = document.createElement("p");
    genre.textContent = `Genre : ${film.Genre}`;

    const plotTitle = document.createElement("h3");
    plotTitle.textContent = "Résumé";

    const plot = document.createElement("p");
    plot.textContent = film.Plot;

    const actors = document.createElement("p");
    actors.textContent = `Acteurs : ${film.Actors}`;

    const dvd = document.createElement("p");
    const dvdDate = film.DVD === "N/A"
      ? "Non communiquée"
      : new Date(film.DVD).toLocaleDateString("fr-FR");
    dvd.textContent = `Sortie DVD : ${dvdDate}`;

    details.append(poster, title, genre, plotTitle, plot, actors, dvd);

    if (film.Ratings?.length) {
      const ratingsTitle = document.createElement("h3");
      ratingsTitle.textContent = "Notes";
      details.append(ratingsTitle);

      film.Ratings.forEach((rating) => {
        const line = document.createElement("p");
        line.textContent = `${rating.Source} : ${rating.Value}`;
        details.append(line);
      });
    }

    status.textContent = "";
  } catch {
    status.textContent = "Erreur de connexion à OMDb. Vérifie ta clé API.";
  }
}

chargerFilm();
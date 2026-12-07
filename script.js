const films = [
  { titre: "Interstellar", resume: "Un voyage de science-fiction au-delà des étoiles." },
  { titre: "Dune", resume: "Une aventure épique sur la planète Arrakis." },
  { titre: "Avatar", resume: "Une découverte extraordinaire sur une planète lointaine." },
  { titre: "Inception", resume: "Un voleur s’introduit dans les rêves." },
  { titre: "The Matrix", resume: "Un homme découvre la vérité sur le monde qui l’entoure." },
  { titre: "Titanic", resume: "Une histoire d’amour à bord d’un célèbre paquebot." },
  { titre: "Gladiator", resume: "Un général romain trahi devient gladiateur." },
  { titre: "Joker", resume: "La naissance d’un des méchants les plus célèbres." },
  { titre: "Coco", resume: "Un garçon voyage au pays des morts pour suivre sa passion." },
  { titre: "Jurassic Park", resume: "Un parc rempli de dinosaures devient incontrôlable." },
  { titre: "The Lion King", resume: "Un jeune lion doit reprendre sa place de roi." },
  { titre: "Spider-Man", resume: "Un adolescent reçoit des pouvoirs d’araignée." }
];

const section = document.querySelector("#film-list");
const status = document.querySelector("#home-status");
const bouton = document.querySelector("#load-more");
let prochainFilm = 0;

async function chargerFilms() {
  bouton.disabled = true;
  const groupe = films.slice(prochainFilm, prochainFilm + 3);
  prochainFilm += groupe.length;

  try {
    for (const filmChoisi of groupe) {
      const params = new URLSearchParams({
        apikey: API_KEY,
        s: filmChoisi.titre,
        type: "movie"
      });

      const reponse = await fetch(`https://www.omdbapi.com/?${params}`);
      const donnees = await reponse.json();

      if (donnees.Response === "False" || !donnees.Search?.length) continue;

      const film = donnees.Search[0];
      const carte = document.createElement("article");
      const affiche = document.createElement("img");
      const titre = document.createElement("h3");
      const resume = document.createElement("p");
      const lien = document.createElement("a");

      const afficheParDefaut = "https://placehold.co/300x450?text=Affiche+indisponible";
affiche.src = film.Poster && film.Poster !== "N/A" ? film.Poster : afficheParDefaut;
affiche.addEventListener("error", () => { affiche.src = afficheParDefaut; }, { once: true });
      affiche.alt = `Affiche du film ${film.Title}`;
      titre.textContent = film.Title;
      resume.textContent = filmChoisi.resume;
      lien.href = `movie.html?id=${encodeURIComponent(film.imdbID)}`;
      lien.textContent = "En savoir plus";

      carte.append(affiche, titre, resume, lien);
      section.insertBefore(carte, bouton);
    }

    status.textContent = "";
  } catch {
    status.textContent = "Impossible de charger les films. Vérifie ta clé API.";
  }

  bouton.hidden = prochainFilm >= films.length;
  bouton.disabled = false;
}

bouton.addEventListener("click", chargerFilms);
chargerFilms();
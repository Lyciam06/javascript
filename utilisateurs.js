class User {
  constructor(id, nom, email, role) {
    this.id = id;
    this.nom = nom;
    this.email = email;
    this.role = role;
  }

  toDOM() {
    const ligne = document.createElement("li");

    const informations = document.createElement("span");
    informations.textContent =
      `${this.nom} — ${this.email} — ${this.role} `;

    const bouton = document.createElement("button");
    bouton.textContent = "Supprimer";
    bouton.type = "button";
    bouton.dataset.id = this.id;

    ligne.appendChild(informations);
    ligne.appendChild(bouton);

    return ligne;
  }
}

class UserManager {
  constructor() {
    this.users = [];
    this.conteneur = document.querySelector("#users");
  }

  addUser(user) {
    this.users.push(user);
    this.render();
  }

  deleteUser(id) {
    this.users = this.users.filter(function (user) {
      return user.id !== id;
    });

    this.render();
  }

  render() {
    this.conteneur.innerHTML = "";

    this.users.forEach((user) => {
      const element = user.toDOM();
      const bouton = element.querySelector("button");

      bouton.addEventListener("click", () => {
        this.deleteUser(user.id);
      });

      this.conteneur.appendChild(element);
    });
  }
}

const userManager = new UserManager();
const userForm = document.querySelector("#userForm");

userForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const nom = document.querySelector("#nom").value;
  const email = document.querySelector("#email").value;
  const role = document.querySelector("#role").value;

  const nouvelUtilisateur = new User(Date.now(), nom, email, role);
  userManager.addUser(nouvelUtilisateur);

  userForm.reset();
});
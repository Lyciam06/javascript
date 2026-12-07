const themeButton = document.getElementById("theme-toggle");

if (localStorage.getItem("theme") === "clair") {
  document.body.classList.add("clair");
}

function updateThemeButton() {
  if (document.body.classList.contains("clair")) {
    themeButton.textContent = "Mode sombre";
  } else {
    themeButton.textContent = "Mode clair";
  }
}

themeButton.addEventListener("click", function () {
  document.body.classList.toggle("clair");

  if (document.body.classList.contains("clair")) {
    localStorage.setItem("theme", "clair");
  } else {
    localStorage.setItem("theme", "sombre");
  }

  updateThemeButton();
});

updateThemeButton();

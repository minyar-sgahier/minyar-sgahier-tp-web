// 1. Mode sombre / Mode clair
const btnTheme = document.getElementById("theme-toggle");

btnTheme.addEventListener("click", function () {
  document.body.classList.toggle("dark");

  if (document.body.classList.contains("dark")) {
    btnTheme.textContent = "Mode clair";
  } else {
    btnTheme.textContent = "Mode sombre";
  }
});

// 2. Validation du formulaire de contact
const form = document.getElementById("contact-form");
const feedback = document.getElementById("form-feedback");

form.addEventListener("submit", function (event) {
  event.preventDefault(); // Empêche le rechargement de la page

  const nom = document.getElementById("nom").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();

  if (nom === "" || email === "" || message === "") {
    feedback.textContent = "Veuillez remplir tous les champs.";
    feedback.className = "form-feedback error";
  } else if (!email.includes("@")) {
    feedback.textContent = "Veuillez entrer une adresse e-mail valide.";
    feedback.className = "form-feedback error";
  } else {
    feedback.textContent = "Merci " + nom + ", votre message a bien été envoyé !";
    feedback.className = "form-feedback success";
    form.reset(); // Vide les champs du formulaire
  }
});

// 3. Bouton retour en haut
const btnTop = document.getElementById("scroll-top");

window.addEventListener("scroll", function () {
  if (window.scrollY > 300) {
    btnTop.classList.add("visible");
  } else {
    btnTop.classList.remove("visible");
  }
});

btnTop.addEventListener("click", function () {
  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
});
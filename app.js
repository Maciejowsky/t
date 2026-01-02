const btn = document.querySelector("#btn");
const title = document.querySelector("#title");
const status = document.querySelector("#status");

let clicked = false;

btn.addEventListener("click", () => {
  clicked = !clicked;

  btn.classList.toggle("active", clicked);
  title.textContent = clicked ? "Działa! ✅" : "Hej 👋";
  status.textContent = clicked
    ? "JS zmienił tekst + CSS zmienił kolor przycisku."
    : "Kliknij przycisk, żeby sprawdzić JS.";
});

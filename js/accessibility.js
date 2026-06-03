const body = document.body;

const increaseBtn = document.getElementById("increaseFont");

const decreaseBtn = document.getElementById("decreaseFont");

const darkBtn = document.getElementById("darkMode");

let currentFont = 16;

increaseBtn.addEventListener("click", () => {
  currentFont += 1;

  document.documentElement.style.fontSize = currentFont + "px";
});

decreaseBtn.addEventListener("click", () => {
  currentFont -= 1;

  document.documentElement.style.fontSize = currentFont + "px";
});

darkBtn.addEventListener("click", () => {
  body.classList.toggle("dark-mode");
});

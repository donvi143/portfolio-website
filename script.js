// Switch between light and dark mode when the button is clicked
const button = document.getElementById("theme-btn");
button.addEventListener("click", function () {
  document.body.classList.toggle("dark");
  button.textContent = document.body.classList.contains("dark") ? "Light mode" : "Dark mode";
});

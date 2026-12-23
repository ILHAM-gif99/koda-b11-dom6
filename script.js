const click = document.querySelector("a");
const gambar = document.getElementById("img");
const input = document.querySelector("input");

gambar.addEventListener("click", function (event) {
  if (input.getAttribute("type") === "password") {
    input.setAttribute("type", "text");
    event.target.setAttribute("src", "eye.svg");
  } else {
    input.setAttribute("type", "password");
    event.target.setAttribute("src", "eye-off.svg");
  }
});

const text = document.getElementById("text");
const btn = document.getElementById("btn");

btn.addEventListener("click", () => {
  text.style.color = (text.style.color === "red") ? "black" : "red";
});

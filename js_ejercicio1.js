const boton = document.querySelector("#cambiar");
const color = document.querySelector("#color");

// Un color hexadecimal es un número entre 0 y 16777215 (ffffff)
function colorAleatorio() {
  const numero = Math.floor(Math.random() * 16777216);
  return "#" + numero.toString(16).padStart(6, "0");
}

boton.addEventListener("click", () => {
  const nuevoColor = colorAleatorio();
  document.body.style.backgroundColor = nuevoColor;
  color.textContent = nuevoColor;
});

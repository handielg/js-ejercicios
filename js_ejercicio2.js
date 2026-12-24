const boton = document.querySelector("#contar");
const contador = document.querySelector("#contador");
let clics = 0;

boton.addEventListener("click", () => {
  clics++;
  contador.textContent = `Clics: ${clics}`;
});

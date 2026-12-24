const campo = document.querySelector("#parrafo");
const palabras = document.querySelector("#palabras");
const caracteres = document.querySelector("#caracteres");

function contar() {
  // \s+ es uno o más espacios o saltos de línea; filter descarta los trozos vacíos
  const trozos = campo.value.split(/\s+/).filter((trozo) => trozo !== "");
  palabras.textContent = trozos.length;
  // [...texto] cuenta un emoji como un carácter, y no como dos
  caracteres.textContent = [...trozos.join("")].length;
}

campo.addEventListener("input", contar);
contar(); // algunos navegadores conservan el texto al recargar

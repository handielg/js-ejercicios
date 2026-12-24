const formulario = document.querySelector("#formulario");
const campo = document.querySelector("#texto");
const lista = document.querySelector("#lista");
const error = document.querySelector("#error");

function agregarElemento(texto) {
  const elemento = document.createElement("li");
  const contenido = document.createElement("span");
  // textContent evita que se interprete como HTML lo que escribe el usuario
  contenido.textContent = texto;

  const eliminar = document.createElement("button");
  eliminar.type = "button";
  eliminar.className = "secundario";
  eliminar.textContent = "Eliminar";
  eliminar.setAttribute("aria-label", `Eliminar ${texto}`);
  eliminar.addEventListener("click", () => {
    elemento.remove();
    campo.focus();
  });

  elemento.append(contenido, eliminar);
  lista.append(elemento);
}

// El evento submit responde al botón y también a la tecla Intro
formulario.addEventListener("submit", (evento) => {
  evento.preventDefault();
  const texto = campo.value.trim();

  if (texto === "") {
    error.textContent = "Escribe un texto antes de agregarlo.";
  } else {
    error.textContent = "";
    agregarElemento(texto);
    campo.value = "";
  }
  campo.focus();
});

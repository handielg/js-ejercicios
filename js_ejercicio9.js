const CLAVE = "tareas";

const formulario = document.querySelector("#formulario");
const campo = document.querySelector("#texto");
const lista = document.querySelector("#lista");
const limpiar = document.querySelector("#limpiar");
const error = document.querySelector("#error");

// localStorage solo guarda texto, por eso se usa JSON
function leerTareas() {
  try {
    const guardadas = JSON.parse(localStorage.getItem(CLAVE));
    return Array.isArray(guardadas) ? guardadas : [];
  } catch {
    return [];
  }
}

let tareas = leerTareas();

function guardar() {
  localStorage.setItem(CLAVE, JSON.stringify(tareas));
}

function actualizarBoton() {
  limpiar.disabled = !tareas.some((tarea) => tarea.completada);
}

function mostrar() {
  lista.replaceChildren();
  tareas.forEach((tarea) => {
    const elemento = document.createElement("li");
    const etiqueta = document.createElement("label");
    const casilla = document.createElement("input");
    const texto = document.createElement("span");

    casilla.type = "checkbox";
    casilla.checked = tarea.completada;
    texto.textContent = tarea.texto;

    casilla.addEventListener("change", () => {
      tarea.completada = casilla.checked;
      guardar();
      actualizarBoton();
    });

    etiqueta.append(casilla, texto);
    elemento.append(etiqueta);
    lista.append(elemento);
  });
  actualizarBoton();
}

formulario.addEventListener("submit", (evento) => {
  evento.preventDefault();
  const texto = campo.value.trim();

  if (texto === "") {
    error.textContent = "Escribe la tarea antes de agregarla.";
  } else {
    error.textContent = "";
    tareas.push({ texto, completada: false });
    guardar();
    mostrar();
    campo.value = "";
  }
  campo.focus();
});

limpiar.addEventListener("click", () => {
  tareas = tareas.filter((tarea) => !tarea.completada);
  guardar();
  mostrar();
  campo.focus();
});

mostrar();

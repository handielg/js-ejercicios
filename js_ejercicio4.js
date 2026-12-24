const animales = ["Perro", "Gato", "Pez", "Conejo", "Hámster", "Loro", "Caballo", "Ratón"];

const campo = document.querySelector("#busqueda");
const lista = document.querySelector("#lista");
const vacio = document.querySelector("#vacio");

// Pasa a minúsculas y quita las tildes: "Ratón" se encuentra con "raton"
function normalizar(texto) {
  return texto.trim().toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
}

function mostrar(elementos) {
  lista.replaceChildren();
  elementos.forEach((animal) => {
    const elemento = document.createElement("li");
    elemento.textContent = animal;
    lista.append(elemento);
  });
  vacio.textContent = elementos.length === 0 ? "No hay resultados." : "";
}

campo.addEventListener("input", () => {
  const busqueda = normalizar(campo.value);
  mostrar(animales.filter((animal) => normalizar(animal).includes(busqueda)));
});

mostrar(animales);

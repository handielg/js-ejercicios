const campo1 = document.querySelector("#numero1");
const campo2 = document.querySelector("#numero2");
const operaciones = document.querySelector("#operaciones");
const resultado = document.querySelector("#resultado");
const error = document.querySelector("#error");

function calcular(operacion, a, b) {
  switch (operacion) {
    case "sumar":
      return a + b;
    case "restar":
      return a - b;
    case "multiplicar":
      return a * b;
    case "dividir":
      return a / b;
  }
}

function mostrarError(mensaje) {
  resultado.textContent = "";
  error.textContent = mensaje;
}

// Un solo evento para los cuatro botones: data-operacion dice cuál se ha pulsado
operaciones.addEventListener("click", (evento) => {
  const operacion = evento.target.dataset.operacion;
  if (!operacion) return;

  // Si el campo está vacío o no contiene un número, value es ""
  if (campo1.value === "" || campo2.value === "") {
    mostrarError("Escribe un número en los dos campos.");
    return;
  }

  const a = Number(campo1.value);
  const b = Number(campo2.value);

  if (operacion === "dividir" && b === 0) {
    mostrarError("No se puede dividir entre cero.");
    return;
  }

  const valor = calcular(operacion, a, b);
  if (!Number.isFinite(valor)) {
    mostrarError("El resultado es demasiado grande.");
    return;
  }

  error.textContent = "";
  // Se redondea para que 0,1 + 0,2 dé 0,3 y no 0,30000000000000004
  const redondeado = Number(valor.toPrecision(12));
  resultado.textContent = `Resultado: ${String(redondeado).replace(".", ",")}`;
});

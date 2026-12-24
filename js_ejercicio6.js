const tiempo = document.querySelector("#tiempo");
const iniciar = document.querySelector("#iniciar");
const pausar = document.querySelector("#pausar");
const reiniciar = document.querySelector("#reiniciar");

let intervalo = null; // null significa que el temporizador está parado
let inicio = 0; // momento en que se pulsó Iniciar
let acumulado = 0; // milisegundos contados antes de la última pausa

// Se usa la hora real porque setInterval se retrasa si la pestaña está oculta
function milisegundos() {
  return intervalo === null ? acumulado : acumulado + Date.now() - inicio;
}

function mostrar() {
  const total = Math.floor(milisegundos() / 1000);
  const horas = Math.floor(total / 3600);
  const minutos = Math.floor((total % 3600) / 60);
  const segundos = total % 60;
  tiempo.textContent = [horas, minutos, segundos]
    .map((numero) => String(numero).padStart(2, "0"))
    .join(":");
}

function parar() {
  acumulado = milisegundos();
  clearInterval(intervalo);
  intervalo = null;
  iniciar.disabled = false;
  pausar.disabled = true;
}

iniciar.addEventListener("click", () => {
  inicio = Date.now();
  intervalo = setInterval(mostrar, 200);
  iniciar.disabled = true;
  pausar.disabled = false;
});

pausar.addEventListener("click", () => {
  parar();
  mostrar();
});

reiniciar.addEventListener("click", () => {
  parar();
  acumulado = 0;
  mostrar();
});

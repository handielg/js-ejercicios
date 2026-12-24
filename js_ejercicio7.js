const formulario = document.querySelector("#formulario");
const campo = document.querySelector("#longitud");
const contrasena = document.querySelector("#contrasena");
const error = document.querySelector("#error");

const LETRAS = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
const NUMEROS = "0123456789";
const ESPECIALES = "!@#$%&*()-_=+?";

// crypto es más seguro que Math.random() para generar contraseñas
function numeroAleatorio(maximo) {
  const limite = 2 ** 32 - (2 ** 32 % maximo);
  const numeros = new Uint32Array(1);
  do {
    crypto.getRandomValues(numeros);
  } while (numeros[0] >= limite);
  return numeros[0] % maximo;
}

function caracterDe(texto) {
  return texto[numeroAleatorio(texto.length)];
}

function generarContrasena(longitud) {
  // Asegura que haya al menos una letra, un número y un carácter especial
  const caracteres = [caracterDe(LETRAS), caracterDe(NUMEROS), caracterDe(ESPECIALES)];
  while (caracteres.length < longitud) {
    caracteres.push(caracterDe(LETRAS + NUMEROS + ESPECIALES));
  }

  // Mezcla los caracteres para que los tres primeros no sigan siempre ese orden
  for (let i = caracteres.length - 1; i > 0; i--) {
    const j = numeroAleatorio(i + 1);
    [caracteres[i], caracteres[j]] = [caracteres[j], caracteres[i]];
  }
  return caracteres.join("");
}

formulario.addEventListener("submit", (evento) => {
  evento.preventDefault();
  const longitud = Number(campo.value);
  contrasena.textContent = "";

  if (campo.value === "" || longitud < 4) {
    error.textContent = "La longitud debe ser mayor o igual a 4.";
  } else if (longitud > 100 || !Number.isInteger(longitud)) {
    error.textContent = "La longitud debe ser un número entero de 100 como máximo.";
  } else {
    error.textContent = "";
    contrasena.textContent = generarContrasena(longitud);
  }
});

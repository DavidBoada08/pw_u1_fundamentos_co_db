/* Declaración de variables globales */
let num1 = 0;
let num2 = 0;

function mostrarDisplay(valor) {
  let elemento = document.getElementById("display");
  elemento.innerText = elemento.innerText + valor;
}

function sumar(num1, num2) {
  return num1 + num2;
}
function restar(num1, num2) {
  return num1 - num2;
}
function multiplicar(num1, num2) {
  return num1 * num2;
}
function dividir(num1, num2) {
  return num1 / num2;
}
function porcentaje(num1, num2) {
  return (num1 * num2) / 100;
}

function borrarDisplay() {
  let elemento = document.getElementById("display");
  elemento.innerText = "";
}

function calcular(operacion) {
  let elemento = document.getElementById("display");
  let texto = elemento.innerText;
  if (!texto) {
    elemento.innerText = "";
    return;
  }

 
  const ops = ['+', '-', '*', '/', '%'];
  let operador = null;
  let indice = -1;
  for (let i = 0; i < texto.length; i++) {
    if (ops.includes(texto[i])) {
      operador = texto[i];
      indice = i;
      break;
    }
  }

  if (indice === -1) {
    elemento.innerText = 'Entrada inválida';
    return;
  }

  let parte1 = texto.substring(0, indice);
  let parte2 = texto.substring(indice + 1);

  num1 = parseFloat(parte1);
  num2 = parseFloat(parte2);

  if (isNaN(num1) || isNaN(num2)) {
    elemento.innerText = 'Número inválido';
    return;
  }

  let resultado = 0;
  switch (operador) {
    case '+':
      resultado = sumar(num1, num2);
      break;
    case '-':
      resultado = restar(num1, num2);
      break;
    case '*':
      resultado = multiplicar(num1, num2);
      break;
    case '/':
      resultado = dividir(num1, num2);
      break;
    case '%':
      resultado = porcentaje(num1, num2);
      break;
    default:
      elemento.innerText = 'Operación no válida';
      return;
  }

  elemento.innerText = resultado;
}

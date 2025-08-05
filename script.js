const temperaturas = [];

function agregarTemperatura() {
  const input = document.getElementById("inputCelsius");
  const mensaje = document.getElementById("mensaje");
  const valor = input.value.trim();

  if (valor === "") {
    mensaje.textContent = "Ingrese un valor.";
    return;
  }

  const numero = parseFloat(valor);
  if (isNaN(numero)) {
    mensaje.textContent = `Error: "${valor}" no es un número válido.`;
  } else {
    const fahrenheit = (numero * 9/5) + 32;
    temperaturas.push({ celsius: numero, fahrenheit: fahrenheit.toFixed(2) });
    mensaje.textContent = `Agregado: ${numero}°C → ${fahrenheit.toFixed(2)}°F`;
  }

  input.value = "";
  input.focus();
}

function finalizar() {
  const resultados = document.getElementById("resultados");
  const mensaje = document.getElementById("mensaje");

  if (temperaturas.length === 0) {
    mensaje.textContent = "No se ingresaron datos.";
    return;
  }

  let html = "<h3>Resultados:</h3><ul>";
  temperaturas.forEach((temp, i) => {
    html += `<li>${i + 1}) ${temp.celsius}°C = ${temp.fahrenheit}°F</li>`;
  });
  html += "</ul>";

  resultados.innerHTML = html;
  mensaje.textContent = "";
}

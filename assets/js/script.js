const form = document.getElementById("weatherForm");
const cityInput = document.getElementById("city");
const result = document.getElementById("result");

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const city = cityInput.value.trim();

  // VALIDAÇÃO
  if (city === "") {
    result.innerHTML = "<p>Por favor, informe o nome da cidade.</p>";
    return; // interrompe o fluxo
  }

  buscarClima(city);
});

  // Se passou na validação
async function buscarClima(city) {
  result.innerHTML = `<p>Buscando clima para ${city}...</p>`;

    try {
        const temp = await getCurrentTemperature(-23.55, -46.63); // Exemplo fixo: São Paulo (lat, lon)
        result.innerHTML = `<p>Temperatura atual em ${city}: ${temp}°C</p>`;
    } catch (err) {
        console.error(err);
        result.innerHTML = `<p>Não foi possível obter a temperatura.</p>`;
    }
}

// Função para obter temperatura atual usando Open-Meteo
/**
 * Obtém a temperatura atual (°C) para as coordenadas fornecidas.
 * Usa fetch com async/await e tratamento básico de erros.
 * @param {number} latitude
 * @param {number} longitude
 * @returns {Promise<number>} Temperatura em °C
 */
async function getCurrentTemperature(latitude, longitude) {
  const url = `https://api.open-meteo.com/v1/forecast?latitude=${encodeURIComponent(latitude)}&longitude=${encodeURIComponent(longitude)}&current_weather=true&temperature_unit=celsius`;

  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`Erro HTTP: ${response.status}`);
    }

    const data = await response.json();
    if (data && data.current_weather && typeof data.current_weather.temperature === "number") {
      return data.current_weather.temperature;
    } else {
      throw new Error("Resposta da API inválida");
    }
  } catch (error) {
    console.error("Erro ao buscar temperatura:", error);
    throw error;
  }
}

// Exemplo de uso: atualiza o elemento #result com a temperatura para São Paulo
async function showTemperatureExample() {
  try {
    const temp = await getCurrentTemperature(-23.55, -46.63); // São Paulo (lat, lon)
    result.innerHTML = `<p>Temperatura atual em São Paulo: ${temp}°C</p>`;
  } catch (err) {
    result.innerHTML = `<p>Não foi possível obter a temperatura.</p>`;
  }
}

// Tornar a função mais acessível globalmente (útil para testes/exemplos no console)
window.getCurrentTemperature = getCurrentTemperature;

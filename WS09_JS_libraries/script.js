let forecast = [];
let nykyinenKaupunki = "";
let kaavio = null;

document.querySelector("#haeSaaPainike").addEventListener("click", haeSaa);

async function getForecast(city, apiKey) {
    const geoUrl = `https://api.openweathermap.org/geo/1.0/direct?q=${encodeURIComponent(city)}&limit=1&appid=${encodeURIComponent(apiKey)}`;
    const geoResponse = await axios.get(geoUrl);

    if (!geoResponse.data || geoResponse.data.length === 0) {
        return [];
    }

    const { lat, lon, name } = geoResponse.data[0];
    nykyinenKaupunki = name;

    const forecastUrl = `https://api.openweathermap.org/data/2.5/forecast?lat=${lat}&lon=${lon}&units=metric&appid=${encodeURIComponent(apiKey)}`;
    const forecastResponse = await axios.get(forecastUrl);

    return forecastResponse.data.list || [];
}

async function haeSaa() {
    const city = document.querySelector("#kaupunki").value.trim();
    const apiKey = document.querySelector("#apiKey").value.trim();
    const viestiEl = document.querySelector("#viesti");

    viestiEl.textContent = "";

    if (!city && !apiKey) {
        viestiEl.textContent = "Please enter both a city name and an API key.";
        return;
    }
    if (!city) {
        viestiEl.textContent = "Please enter a city name.";
        return;
    }
    if (!apiKey) {
        viestiEl.textContent = "Please enter an API key.";
        return;
    }

    $("#saaYllatys").show();

    try {
        forecast = await getForecast(city, apiKey);

        if (forecast.length === 0) {
            viestiEl.textContent = "City not found";
            document.querySelector("#kaupunkiOtsikko").textContent = "";
            document.querySelector("#forecastSummary").textContent = "";
            if (kaavio) {
                kaavio.destroy();
                kaavio = null;
            }
            return;
        }

        document.querySelector("#kaupunkiOtsikko").textContent = nykyinenKaupunki;

        const temperatures = forecast.map((item) => item.main.temp);
        const minTemp = Math.round(Math.min(...temperatures));
        const maxTemp = Math.round(Math.max(...temperatures));
        const minText = minTemp > 0 ? `+${minTemp}` : `${minTemp}`;
        const maxText = maxTemp > 0 ? `+${maxTemp}` : `${maxTemp}`;
        document.querySelector("#forecastSummary").textContent = `${nykyinenKaupunki} · ${minText} to ${maxText} °C`;

        paivitaKaavio();
    } catch (error) {
        if (error.response && error.response.status === 401) {
            viestiEl.textContent = "Invalid API key. Please check your key and try again.";
        } else {
            viestiEl.textContent = "Could not load weather forecast. Please try again.";
        }
    } finally {
        $("#saaYllatys").hide();
    }
}

function paivitaKaavio() {
    if (!forecast || forecast.length === 0) {
        return;
    }

    const chartType = document.querySelector("#chartType").value;
    const labels = forecast.map((item) => item.dt_txt);
    const temperatures = forecast.map((item) => item.main.temp);

    const ctx = document.querySelector("#tempChart").getContext("2d");

    if (kaavio) {
        kaavio.destroy();
    }

    kaavio = new Chart(ctx, {
        type: chartType,
        data: {
            labels: labels,
            datasets: [
                {
                    label: `Temperature (°C) - ${nykyinenKaupunki}`,
                    data: temperatures,
                    borderColor: "#0284c7",
                    backgroundColor: "rgba(2, 132, 199, 0.35)",
                    borderWidth: 2,
                    tension: 0.2
                }
            ]
        },
        options: {
            responsive: true
        }
    });
}
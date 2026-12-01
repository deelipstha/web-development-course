// Application state
let map = null;
let marker = null;
let forecastChart = null;
let currentCityData = null;

// DOM references
const searchForm = document.getElementById("search-form");
const cityInput = document.getElementById("city-input");
const statusMessage = document.getElementById("status-message");
const dashboard = document.getElementById("dashboard");

const cityNameEl = document.getElementById("city-name");
const weatherDescEl = document.getElementById("weather-desc");
const tempValueEl = document.getElementById("temp-value");
const windValueEl = document.getElementById("wind-value");
const coordsValueEl = document.getElementById("coords-value");

const saveCityBtn = document.getElementById("save-city-btn");
const favoritesListEl = document.getElementById("favorites-list");

const STORAGE_KEY = "weatherDashboardFavorites";

// Convert WMO weather codes into human-readable descriptions
function getWeatherDescription(code) {
    const descriptions = {
        0: "Clear sky",
        1: "Mainly clear",
        2: "Partly cloudy",
        3: "Overcast",
        45: "Fog",
        48: "Depositing rime fog",
        51: "Light drizzle",
        53: "Moderate drizzle",
        55: "Dense drizzle",
        61: "Slight rain",
        63: "Moderate rain",
        65: "Heavy rain",
        71: "Slight snow fall",
        73: "Moderate snow fall",
        75: "Heavy snow fall",
        80: "Slight rain showers",
        81: "Moderate rain showers",
        82: "Violent rain showers",
        95: "Thunderstorm"
    };
    return descriptions[code] || "Weather code: " + code;
}

// Fetch city coordinates and 7-day forecast using Axios
async function loadCityWeather(cityQuery) {
    const trimmed = cityQuery.trim();
    if (!trimmed) return;

    statusMessage.textContent = "Loading weather for \"" + trimmed + "\"...";

    try {
        // 1. Geocoding lookup via Axios
        const geoUrl = "https://geocoding-api.open-meteo.com/v1/search?name=" + encodeURIComponent(trimmed) + "&count=1&language=en&format=json";
        const geoResponse = await axios.get(geoUrl);

        if (!geoResponse.data.results || geoResponse.data.results.length === 0) {
            statusMessage.textContent = "No city found matching \"" + trimmed + "\". Try another search.";
            return;
        }

        const place = geoResponse.data.results[0];
        const name = place.name;
        const country = place.country;
        const latitude = place.latitude;
        const longitude = place.longitude;

        // 2. Forecast request via Axios
        const forecastUrl =
            "https://api.open-meteo.com/v1/forecast" +
            "?latitude=" + latitude +
            "&longitude=" + longitude +
            "&current=temperature_2m,wind_speed_10m,weather_code" +
            "&daily=weather_code,temperature_2m_max,temperature_2m_min" +
            "&timezone=auto";

        const forecastResponse = await axios.get(forecastUrl);
        const current = forecastResponse.data.current;
        const daily = forecastResponse.data.daily;

        currentCityData = {
            name: name,
            country: country,
            latitude: latitude,
            longitude: longitude,
            temperature: current.temperature_2m,
            windSpeed: current.wind_speed_10m,
            weatherCode: current.weather_code,
            dates: daily.time,
            maxTemps: daily.temperature_2m_max,
            minTemps: daily.temperature_2m_min
        };

        renderDashboard(currentCityData);
        statusMessage.textContent = "";
        dashboard.classList.remove("hidden");
    } catch (error) {
        console.error("Error fetching weather data:", error);
        statusMessage.textContent = "Could not load weather data. Please check your connection and try again.";
    }
}

// Update weather summary, Leaflet map, and Chart.js chart
function renderDashboard(data) {
    const label = data.country ? data.name + ", " + data.country : data.name;
    cityNameEl.textContent = label;
    weatherDescEl.textContent = getWeatherDescription(data.weatherCode);
    tempValueEl.textContent = data.temperature + " \u00B0C";
    windValueEl.textContent = data.windSpeed + " km/h";
    coordsValueEl.textContent = data.latitude.toFixed(2) + ", " + data.longitude.toFixed(2);

    updateSaveButtonLabel(data.name);
    updateMap(data.latitude, data.longitude, label);
    updateChart(data.dates, data.maxTemps, data.minTemps);
}

// Initialize or update Leaflet map and marker
function updateMap(lat, lon, label) {
    if (!map) {
        map = L.map("map").setView([lat, lon], 10);
        L.tileLayer("https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png", {
            attribution: "&copy; OpenStreetMap contributors &copy; CARTO",
            subdomains: "abcd",
            maxZoom: 19
        }).addTo(map);
        marker = L.marker([lat, lon]).addTo(map).bindPopup(label).openPopup();
    } else {
        map.setView([lat, lon], 10);
        marker.setLatLng([lat, lon]).setPopupContent(label).openPopup();
    }

    setTimeout(function () {
        map.invalidateSize();
    }, 100);
}

// Create or update Chart.js 7-day forecast chart
function updateChart(dates, maxTemps, minTemps) {
    const ctx = document.getElementById("forecast-chart").getContext("2d");

    if (forecastChart) {
        forecastChart.destroy();
    }

    forecastChart = new Chart(ctx, {
        type: "line",
        data: {
            labels: dates,
            datasets: [
                {
                    label: "Max Temp (\u00B0C)",
                    data: maxTemps,
                    borderColor: "#dc2626",
                    backgroundColor: "rgba(220, 38, 38, 0.12)",
                    tension: 0.25,
                    fill: false
                },
                {
                    label: "Min Temp (\u00B0C)",
                    data: minTemps,
                    borderColor: "#2563eb",
                    backgroundColor: "rgba(37, 99, 235, 0.12)",
                    tension: 0.25,
                    fill: false
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
                y: {
                    title: {
                        display: true,
                        text: "Temperature (\u00B0C)"
                    }
                }
            }
        }
    });
}

// localStorage helpers for saved favorite cities
function getFavorites() {
    try {
        const raw = localStorage.getItem(STORAGE_KEY);
        return raw ? JSON.parse(raw) : [];
    } catch (e) {
        return [];
    }
}

function saveFavorites(list) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
}

function updateSaveButtonLabel(cityName) {
    const favorites = getFavorites();
    const exists = favorites.some(function (c) {
        return c.toLowerCase() === cityName.toLowerCase();
    });
    saveCityBtn.textContent = exists ? "Saved" : "+ Save City";
}

function renderFavorites() {
    const favorites = getFavorites();
    favoritesListEl.innerHTML = "";

    if (favorites.length === 0) {
        const emptyNote = document.createElement("span");
        emptyNote.textContent = "None yet";
        favoritesListEl.appendChild(emptyNote);
        return;
    }

    favorites.forEach(function (city) {
        const chip = document.createElement("button");
        chip.type = "button";
        chip.className = "fav-chip";
        chip.textContent = city;
        chip.addEventListener("click", function () {
            cityInput.value = city;
            loadCityWeather(city);
        });
        favoritesListEl.appendChild(chip);
    });
}

// Toggle saving/removing the active city
saveCityBtn.addEventListener("click", function () {
    if (!currentCityData) return;

    const cityName = currentCityData.name;
    const favorites = getFavorites();
    const index = favorites.findIndex(function (c) {
        return c.toLowerCase() === cityName.toLowerCase();
    });

    if (index >= 0) {
        favorites.splice(index, 1);
    } else {
        favorites.push(cityName);
    }

    saveFavorites(favorites);
    renderFavorites();
    updateSaveButtonLabel(cityName);
});

// Handle search form submit
searchForm.addEventListener("submit", function (event) {
    event.preventDefault();
    loadCityWeather(cityInput.value);
});

// Initial load on page open
renderFavorites();
loadCityWeather("Jyvaskyla");
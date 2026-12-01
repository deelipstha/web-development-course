# Weather & Forecast Dashboard

**Author(s):** Deelip shrestha

---

## Project Plan

### Project Idea
Weather & Forecast Dashboard is a single-page web application for checking real-time weather conditions, geographic locations, and 7-day temperature forecasts for any city worldwide. It is designed for everyday travelers, students, and commuters who want a clear visual overview of current conditions and upcoming temperature trends in one place.

### Planned Features
- **City Weather Search (Axios + Open-Meteo API):** Search any city by name to fetch current temperature, wind speed, weather conditions, and a 7-day forecast without requiring an API key.
- **Interactive Location Map (Leaflet):** Display an interactive map centered on the searched city with a location marker and popup label.
- **7-Day Temperature Chart (Chart.js):** Visualize daily maximum and minimum temperatures over the next seven days in a responsive line chart.
- **Saved Favorite Cities (`localStorage`):** Save and reload favorite cities across browser sessions.

### Wireframe / Sketch
![Application Wireframe](./wireframe.png)

---

## Web Links
- **Published application:** https://[your-github-username].github.io/weather-dashboard/
- **GitHub repository:** https://github.com/[your-github-username]/weather-dashboard
- **Project video presentation:** [Paste your unlisted YouTube or Laurea Video URL here]

---

## About the Application
**Weather & Forecast Dashboard** combines live meteorological data with interactive map and chart visualizations. When a user searches for a city, the application resolves its coordinates using the Open-Meteo Geocoding API, retrieves current and 7-day forecast data via Axios, updates the DOM with current weather statistics, centers a Leaflet map on the coordinates, and renders a two-series Chart.js line chart comparing daily high and low temperatures.

---

## Technologies
- **HTML** – semantic page structure, search form, cards, map container, and chart canvas
- **CSS** – responsive card layout, visual hierarchy, and explicit sizing for the map and chart containers
- **JavaScript** – asynchronous data fetching (`async/await`), event handling, DOM manipulation, and state management
- **Axios** – HTTP client used to query the Open-Meteo Geocoding and Forecast REST APIs
- **Chart.js** – renders the 7-day maximum and minimum temperature line chart on an HTML `<canvas>`
- **Leaflet** – renders the interactive map and updates the city marker dynamically
- **`localStorage`** – stores and restores the user's saved favorite cities in the browser

---

## How to Use the Application
1. Open the published application using the GitHub Pages link above.
2. Enter a city name (for example, `Jyvaskyla`, `Helsinki`, or `Tokyo`) in the search bar and click **Search**.
3. View the current temperature, wind speed, coordinates, interactive Leaflet map, and 7-day Chart.js forecast.
4. Click **+ Save City** to store the city in **Saved Cities**, then refresh the page to confirm that `localStorage` retains your saved list.

---

## Running the Application Locally
1. Clone or download this repository to your computer.
2. Open the `Weather-dashboard` folder.
3. Open `index.html` in a web browser (or launch it with VS Code Live Server).

---

## Screenshots
![Application Screenshot](./Weather.png)

---

## Known Issues / Limitations
- Only the top matching city from the geocoding API is displayed when multiple cities share the same name.
- Requires an active internet connection to load external CDN libraries, map tiles, and Open-Meteo API data.

---

## Self-Assessment and Learning Reflection
- **What did I succeed in?** I successfully built a working, responsive weather dashboard that connects two Open-Meteo API endpoints using Axios and updates both a Leaflet map and a Chart.js forecast chart dynamically, while saving favorite cities in `localStorage`.
- **What was challenging?** Handling file encoding and script syntax issues during testing, as well as resolving map tile blocking and ensuring the Leaflet map resized properly when the dashboard container became visible, required careful debugging with browser developer tools.
- **What would I improve if I had more time?** I would add a selector dropdown when multiple cities match a search query, a Celsius/Fahrenheit unit toggle, and hourly forecast breakdowns.
- **What did I learn about HTML, CSS, JavaScript and DOM scripting?** I learned how to load third-party JavaScript libraries via CDN, chain asynchronous API calls with `async/await` and Axios, destroy and recreate Chart.js instances cleanly on new searches, and persist user data with `localStorage`.
- **What remained unclear or what would I like to learn more about?** I would like to learn more about bundling front-end dependencies with npm and Vite, as well as handling more advanced API rate limits and caching.
- **My self-assessed project grade:** [9]/10 points

---

## Sources and Acknowledgements
- **Open-Meteo Weather & Geocoding API Documentation:** https://open-meteo.com/en/docs
- **Axios Documentation:** https://axios-http.com/docs/intro
- **Chart.js Documentation:** https://www.chartjs.org/docs/latest/
- **Leaflet Quick Start Guide:** https://leafletjs.com/examples/quick-start/
- **AI tool used:** Gemini
  - **How the tool was used:** Used as a step-by-step tutor to plan the project architecture, structure and debug the HTML/CSS/JS code for integrating Axios, Chart.js, and Leaflet, and draft the README template. All code was tested locally, debugged, and understood before submission.

---

## License
This project is licensed under the MIT License.

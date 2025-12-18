const geoBtn = document.getElementById("geoBtn");
const weatherBox = document.getElementById("weatherBox");

geoBtn.addEventListener("click", getGeoWeather);

function getGeoWeather() {
  if (!navigator.geolocation) {
    weatherBox.innerHTML = "<p>Geolocation not supported.</p>";
    return;
  }

  weatherBox.innerHTML = "<p>Getting your location...</p>";

  navigator.geolocation.getCurrentPosition(
    async (position) => {
      const lat = position.coords.latitude;
      const lon = position.coords.longitude;

      const url = `https://wttr.in/${lat},${lon}?format=j1`;

      try {
        const response = await fetch(url);
        const data = await response.json();

        const current = data.current_condition[0];

        weatherBox.innerHTML = `
          <h2>Your Location Weather</h2>
          <p>${current.weatherDesc[0].value}</p>
          <p>🌡 Temperature: ${current.temp_C} °C</p>
          <p>💧 Humidity: ${current.humidity}%</p>
          <p>💨 Wind: ${current.windspeedKmph} km/h</p>
        `;
      } catch (err) {
        weatherBox.innerHTML = "<p>Failed to fetch weather.</p>";
      }
    },
    () => {
      weatherBox.innerHTML = "<p>Location access denied.</p>";
    }
  );
}

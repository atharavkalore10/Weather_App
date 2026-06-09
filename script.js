async function getWeather() {

    const city = document.getElementById("city").value;

    if (city === "") {
        alert("Please enter city name");
        return;
    }

    try {

        const geoResponse = await fetch(
            `https://geocoding-api.open-meteo.com/v1/search?name=${city}&count=1`
        );

        const geoData = await geoResponse.json();

        if (!geoData.results) {
            document.getElementById("weatherResult").innerHTML =
                "<p>❌ City not found!</p>";
            return;
        }

        const lat = geoData.results[0].latitude;
        const lon = geoData.results[0].longitude;

        const weatherResponse = await fetch(
            `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true`
        );

        const weatherData = await weatherResponse.json();

        document.getElementById("weatherResult").innerHTML = `
            <h3>📍 ${geoData.results[0].name}</h3>

            <div class="stat-grid">

                <div class="stat-tile">
                    <div class="val">${weatherData.current_weather.temperature}°C</div>
                    <div class="lbl">Temperature</div>
                </div>

                <div class="stat-tile">
                    <div class="val">${weatherData.current_weather.windspeed}</div>
                    <div class="lbl">Wind km/h</div>
                </div>

                <div class="stat-tile">
                    <div class="val">${weatherData.current_weather.weathercode}</div>
                    <div class="lbl">Weather Code</div>
                </div>

            </div>
        `;

    } catch (error) {

        document.getElementById("weatherResult").innerHTML =
            "<p>⚠️ Error fetching data</p>";

        console.error(error);
    }
}
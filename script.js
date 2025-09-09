const apiKey = "6828fae4e5a44ec08ce155751250209";
const searchBox = document.querySelector(".search input");
const searchBtn = document.querySelector(".search button");
const weatherIcon = document.querySelector(".weather-icon");
async function checkWeather(city) {
    const apiUrl = `https://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${city}&aqi=yes`;
    const response = await fetch(apiUrl);

    if (!response.ok) {
        document.querySelector(".error").style.display = "block";
        document.querySelector(".weather").style.display = "none";
        return;
    }
    const data = await response.json();
    document.querySelector(".temp").innerHTML = Math.round(data.current.temp_c) + "°C";
    document.querySelector(".city").innerHTML = data.location.name;
    document.querySelector(".humidity").innerHTML = data.current.humidity + "%";
    document.querySelector(".wind").innerHTML = data.current.wind_kph + " km/h";
    document.querySelector(".weather").style.display = "block";
    document.querySelector(".error").style.display = "none";
    updateWeatherIcon(data.current.condition.text);
}
function updateWeatherIcon(conditionText) {
    const condition = conditionText.toLowerCase();

    if (condition.includes("cloud")) {
        weatherIcon.src = "images/cloud.png";
    } else if (condition.includes("rain")) {
        weatherIcon.src = "images/rain.png";
    } else if (condition.includes("drizzle")) {
        weatherIcon.src = "images/drizzle.png";
    } else if (condition.includes("mist") || condition.includes("fog") || condition.includes("haze")) {
        weatherIcon.src = "images/mist.png";
    } else if (condition.includes("snow")) {
        weatherIcon.src = "images/snow.png";
    } else if (condition.includes("thunder")) {
        weatherIcon.src = "images/thunder.png";
    } else if (condition.includes("sunny") || condition.includes("clear")) {
        weatherIcon.src = "images/clear.png";
    
    }
}
searchBtn.addEventListener("click", () => {
    checkWeather(searchBox.value);
});

const apikey = "2bfc9c826906976e7bdc6e8f7dff8d34";
const weatherDataEl = document.getAnimations("weather-data");
const cityInputEl = document.getElementById("city-input");
const formEl = document.querySelector("form");

// weatherDataEl.addEventListener("click", seeWeather);
// cityInputEl.addEventListener("click", seeCity);

formEl.addEventListener("submit", (event) => {
    //  pour que la page se refrech pas on doit faire
    event.preventDefault();
    const cityValue = cityInputEl.value;
    // on peut acceder a la valeur de cityInput
    getWeatherData(cityValue);
});
async function getWeatherData(cityValue) {
    try {
        // avec await on doit attendre for la reponse de fetch pour passer a la ligne suivante
        const response = await fetch(
            `https://api.openweathermap.org/data/2.5/weather?q=${cityValue}&appid=${apikey}&units=metric`
        );
        if (!response.ok) {
            throw new Error("Vous avez une erreur Ntetwork is not ok ");
        }
        // ca va convertir la response en data
        const data = await response.json();
        const temperature = Math.round(data.main.temp);
        const description = data.weather[0].description;
        const icon = data.weather[0].icon;

        const details = [
            `Feels like : ${Math.round(data.main.feels_like)}`,
            `Humidity : ${data.main.humidity}`,
            `Wind speed : ${data.wind.speed}`,
        ];
        weatherDataEl.querySelector(".icon").innerHtml = `<img
                        src="http://openweathermap.org/img/wn/${icon}.png"
                        alt="weather icon"
                    >`;
    } catch (error) {}
}

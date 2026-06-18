const apiKey = "ASZGVHDCBJDJDMVNFGHFJNJF";

const searchBtn = document.getElementById("searchBtn");
const cityInput = document.getElementById("cityInput");

const cityName = document.getElementById("cityName");
const temp = document.getElementById("temp");
const humidity = document.getElementById("humidity");
const wind = document.getElementById("wind");
const condition = document.getElementById("condition");

const errorMessage = document.getElementById("errorMessage");


// Fetch Weather Data
async function getWeather(city) {

    try {

        errorMessage.textContent = "";

        const response = await fetch(
            `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`
        );

        // Handle HTTP Errors
        if (!response.ok) {
            throw new Error("City not found");
        }

        // Convert response to JSON
        const data = await response.json();

        console.log(data);

        // Parse Nested JSON Data
        cityName.textContent = data.name;
        temp.textContent = `${data.main.temp} °C`;
        humidity.textContent = `${data.main.humidity}%`;
        wind.textContent = `${data.wind.speed} km/h`;
        condition.textContent = data.weather[0].main;

    } catch (error) {

        errorMessage.textContent = error.message;

        cityName.textContent = "--";
        temp.textContent = "--";
        humidity.textContent = "--";
        wind.textContent = "--";
        condition.textContent = "--";
    }
}


// Search Button Event
searchBtn.addEventListener("click", () => {

    const city = cityInput.value.trim();

    if(city !== ""){
        getWeather(city);
    }

});


// Enter Key Support
cityInput.addEventListener("keypress", (e) => {

    if(e.key === "Enter"){
        searchBtn.click();
    }

});

const cityInput = document.querySelector(".city-input");
const searchBtn = document.querySelector(".search-btn");
const cityBtns = document.querySelectorAll(".city-btn");

const cityName = document.querySelector(".city-name");
const temp = document.querySelector(".temperature");
const description = document.querySelector(".weather-description");
const humidity = document.querySelector(".humidity");
const wind = document.querySelector(".wind");
const icon = document.querySelector(".weather-icon");
const dateTime = document.querySelector(".date-time");

function updateDateTime() {
  dateTime.innerText = new Date().toLocaleString();
}

setInterval(updateDateTime, 1000);
updateDateTime();

async function getWeather(city) {
  try {
    const response = await fetch(
      `https://wttr.in/${city}?format=j1`
    );

    const data = await response.json();
    const current = data.current_condition[0];
    const location = data.nearest_area[0];

    cityName.innerText = city;
    temp.innerText = Math.round(current.temp_C) + "°C";
    description.innerText = current.weatherDesc[0].value;
    humidity.innerText = current.humidity + "%";
    wind.innerText = Math.round(current.windspeedKmph) + " km/h";
    icon.src = current.weatherIconUrl[0].value;

  } catch (error) {
    console.error(error);
    alert("City not found. Try another city!");
  }
}

searchBtn.addEventListener("click", () => {
  const city = cityInput.value.trim();
  if (city !== "") {
    getWeather(city);
    cityInput.value = "";
  }
});

cityInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") {
    searchBtn.click();
  }
});

cityBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    const city = btn.getAttribute("data-city");
    getWeather(city);
  });
});

// Load default city
getWeather("Ahmedabad");
const input = document.querySelector(".search-input");
const button = document.querySelector(".search-button");
const cityname = document.querySelector(".city-name");
const temperature = document.querySelector(".temperature");
const weather_description = document.querySelector(".weather-description");
const humidity = document.querySelector(".humidity");
const windspeed = document.querySelector(".wind-speed");

let city;

button.addEventListener("click", (e) => {
  e.preventDefault();
  city = input.value;
  cityname.innerText = city;

  getdata();
});

async function getdata() {
  const url = `http://api.weatherapi.com/v1/current.json?key=7db81e173b85409a91f172725250911&q=${city}&aqi=no`;
  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`Response Status: ${response.status}`);
    }

    const result = await response.json();
    temperature.innerText = `${result.current.temp_c}°c`;
    weather_description.innerText = `Weather Description: ${result.current.condition.text} `;
    humidity.innerText = `Humidity: ${result.current.humidity}%`;
    windspeed.innerText = `Wind Speed: ${result.current.wind_kph} kph`;
    console.log(result.location.country);
    console.log(result);
  } catch (error) {
    console.error(error.message);
  }
}

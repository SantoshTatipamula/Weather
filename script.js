let cityName = document.querySelector(".weather_city");
let dateTime = document.querySelector(".weather_date_time");
let w_forecast = document.querySelector(".weather_forecast");
let w_icon = document.querySelector(".weather_icon");
let w_temperature = document.querySelector(".weather_temperature");
let w_minTem = document.querySelector(".weather_min");
let w_maxTem = document.querySelector(".weather_max");

let w_feelsLike = document.querySelector(".weather_feelsLike");
let w_humidity = document.querySelector(".weather_humidity");
let w_wind = document.querySelector(".weather_wind");
let w_pressure = document.querySelector(".weather_pressure");

let citySearch = document.querySelector(".weather_search");

// to get the actual country name

const getCountryName = (code) => {
  return new Intl.DisplayNames(["en"], { type: "region" }).of(code);
};

// to get data and time

const getDateTime = (timezone) => {
  // get current UTC time in milliseconds
  const nowUTC = Date.now() + new Date().getTimezoneOffset() * 60000;

  // add city timezone offset (convert seconds → milliseconds)
  const curDate = new Date(nowUTC + timezone * 1000);
  console.log(curDate);

  const options = {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
    hour: "numeric",
    minute: "numeric",
  };

  const formatter = new Intl.DateTimeFormat("en-US", options);

  return formatter.format(curDate);
};

let city = "Hyderabad";

citySearch.addEventListener("submit", (e) => {
  e.preventDefault();

  let cityName = document.querySelector(".city_name");

  city = cityName.value;

  getWeatherData();

  cityName.value = "";
});

const getWeatherData = async () => {
  const weatherUrl = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=75188d674b95dc17e9f5fe6a93d21970&units=metric`;

  try {
    const res = await fetch(weatherUrl);
    const data = await res.json();
    console.log(data);

    if (data.cod !== 200) {
      alert(data.message);
      return;
    }

    const { main, name, weather, wind, sys, dt, timezone } = data;

    cityName.innerHTML = `${data.name},${getCountryName(data.sys.country)}`;
    dateTime.innerHTML = getDateTime(data.timezone);

    w_forecast.innerHTML = `${data.weather[0].main}`;
    w_icon.innerHTML = `<img src="https://openweathermap.org/img/wn/${data.weather[0].icon}@4x.png"/>`;

    w_temperature.innerHTML = `${data.main.temp}&#176`;
    w_minTem.innerHTML = `Min: ${data.main.temp_min.toFixed()}&#176`;
    w_maxTem.innerHTML = `Max: ${data.main.temp_max.toFixed()}&#176`;

    w_feelsLike.innerHTML = `${data.main.feels_like.toFixed(2)}&#176`;
    w_humidity.innerHTML = `${data.main.humidity} %`;
    w_wind.innerHTML = `${data.wind.speed} m/s`;
    w_pressure.innerHTML = `${data.main.pressure} hPa`;
  } catch (error) {
     alert("Unable to fetch data. Try again later.");
  }
};

window.addEventListener("DOMContentLoaded", getWeatherData());

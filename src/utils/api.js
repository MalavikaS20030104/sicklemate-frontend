// src/utils/api.js
import axios from "axios";

// Replace with your OpenWeatherMap API key
const WEATHER_API_KEY = "55875dc3876f08c5d63cd5532bc36e2a";

export async function fetchWeather(city) {
  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${WEATHER_API_KEY}&units=metric`;

  const response = await axios.get(url);
  return {
    temp: response.data.main.temp,
    humidity: response.data.main.humidity,
    lat: response.data.coord.lat,
    lon: response.data.coord.lon,
    description: response.data.weather[0].description,
  };
}

export async function fetchAltitude(lat, lon) {
  const url = `https://api.open-elevation.com/api/v1/lookup?locations=${lat},${lon}`;

  const response = await axios.get(url);
  return response.data.results[0].elevation;
}

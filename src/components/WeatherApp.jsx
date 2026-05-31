import { useState } from "react";
import SearchBar from "./SearchBar";
import WeatherDisplay from "./WeatherDisplay";
import Forecast from "./Forecast";
import CityMap from "./CityMap";

function WeatherApp() {
  const [city, setCity] = useState("");
  const [lastSearchedCity, setLastSearchedCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [forecast, setForecast] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [unit, setUnit] = useState("imperial");

  const apiKey = import.meta.env.VITE_OPENWEATHER_API_KEY;
  const symbol = unit === "imperial" ? "°F" : "°C";

  function getFriendlyError(status) {
    if (status === 401) {
      return "API key issue. Check that your OpenWeatherMap API key is correct.";
    }

    if (status === 404) {
      return "City not found. Please check the spelling and try again.";
    }

    if (status === 429) {
      return "Too many requests. Please wait a moment and try again.";
    }

    if (status >= 500) {
      return "OpenWeatherMap is having trouble right now. Please try again later.";
    }

    return "Something went wrong. Please try again.";
  }

  function getBackgroundClass() {
    if (!weather) return "default-bg";

    const condition = weather.weather[0].main.toLowerCase();

    if (condition.includes("clear")) return "sunny-bg";
    if (condition.includes("cloud")) return "cloudy-bg";
    if (condition.includes("rain")) return "rainy-bg";
    if (condition.includes("snow")) return "snowy-bg";
    if (condition.includes("thunderstorm")) return "storm-bg";

    return "default-bg";
  }

  async function getWeather(cityName, selectedUnit = unit) {
    setLoading(true);
    setError("");
    setWeather(null);
    setForecast([]);

    try {
      if (!apiKey) {
        throw new Error("Missing API key. Check your .env file.");
      }

      const weatherResponse = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${cityName}&appid=${apiKey}&units=${selectedUnit}`
      );

      if (!weatherResponse.ok) {
        throw new Error(getFriendlyError(weatherResponse.status));
      }

      const weatherData = await weatherResponse.json();
      setWeather(weatherData);

      const forecastResponse = await fetch(
        `https://api.openweathermap.org/data/2.5/forecast?q=${cityName}&appid=${apiKey}&units=${selectedUnit}`
      );

      if (!forecastResponse.ok) {
        throw new Error(getFriendlyError(forecastResponse.status));
      }

      const forecastData = await forecastResponse.json();

      if (!forecastData.list || forecastData.list.length === 0) {
        throw new Error("Forecast data is unavailable for this city.");
      }

      const dailyForecast = forecastData.list.filter((item) =>
        item.dt_txt.includes("12:00:00")
      );

      setForecast(dailyForecast.slice(0, 5));
      setLastSearchedCity(cityName);
      setCity("");
    } catch (err) {
      setError(err.message || "Unexpected error. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  function handleSearch(e) {
    e.preventDefault();

    if (!city.trim()) {
      setError("Please enter a city name before searching.");
      return;
    }

    if (city.trim().length < 2) {
      setError("City name must be at least 2 characters long.");
      return;
    }

    getWeather(city.trim());
  }

  function handleUnitChange(newUnit) {
    setUnit(newUnit);

    if (lastSearchedCity) {
      getWeather(lastSearchedCity, newUnit);
    }
  }

  return (
    <main className={`app ${getBackgroundClass()}`}>
      <h1>Weather App</h1>

      <div className="unit-toggle">
        <button
          className={unit === "imperial" ? "active" : ""}
          onClick={() => handleUnitChange("imperial")}
        >
          °F
        </button>

        <button
          className={unit === "metric" ? "active" : ""}
          onClick={() => handleUnitChange("metric")}
        >
          °C
        </button>
      </div>

      <SearchBar city={city} setCity={setCity} handleSearch={handleSearch} />

      {loading && <div className="spinner"></div>}

      {error && <p className="error">{error}</p>}

      {weather && <WeatherDisplay weather={weather} symbol={symbol} />}

      {weather && (
        <CityMap
          lat={weather.coord.lat}
          lon={weather.coord.lon}
          city={weather.name}
        />
      )}

      {forecast.length > 0 && <Forecast forecast={forecast} symbol={symbol} />}
    </main>
  );
}

export default WeatherApp;
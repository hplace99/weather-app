function WeatherDisplay({ weather, symbol }) {
  const icon = weather.weather[0].icon.replace("n", "d");

  return (
    <section className="weather-card">
      <h2>
        {weather.name}, {weather.sys.country}
      </h2>

      <img
        className="weather-icon"
        src={`https://openweathermap.org/img/wn/${icon}@2x.png`}
        alt={weather.weather[0].description}
      />

      <p>Temperature: {Math.round(weather.main.temp)}{symbol}</p>
      <p>Feels Like: {Math.round(weather.main.feels_like)}{symbol}</p>
      <p>Humidity: {weather.main.humidity}%</p>
      <p>Wind Speed: {weather.wind.speed} {symbol === "°F" ? "mph" : "m/s"}</p>
      <p className="condition">{weather.weather[0].description}</p>
    </section>
  );
}

export default WeatherDisplay;
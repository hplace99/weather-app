function Forecast({ forecast, symbol }) {
  return (
    <section className="forecast">
      <h2>5-Day Forecast</h2>

      <div className="forecast-list">
        {forecast.map((item) => {
          const icon = item.weather[0].icon.replace("n", "d");

          const date = new Date(item.dt * 1000);

          const day = date.toLocaleDateString("en-US", {
            weekday: "long",
          });

          const formattedDate = date.toLocaleDateString("en-US", {
            month: "long",
            day: "numeric",
          });

          return (
            <div className="forecast-card" key={item.dt}>
              <h3>{day}</h3>

              <p className="forecast-date">{formattedDate}</p>

              <p className="forecast-temp">
                {Math.round(item.main.temp)}
                {symbol}
              </p>

              <p>High: {Math.round(item.main.temp_max)}{symbol}</p>
              <p>Low: {Math.round(item.main.temp_min)}{symbol}</p>

              <p className="forecast-description">
                {item.weather[0].description}
              </p>

              <img
                className="weather-icon"
                src={`https://openweathermap.org/img/wn/${icon}@2x.png`}
                alt={item.weather[0].description}
              />
            </div>
          );
        })}
      </div>
    </section>
  );
}

export default Forecast;
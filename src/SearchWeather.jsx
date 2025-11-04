import { useState } from "react";
import "./App.css";

const SearchWeather = () => {
  const [weather, setWeather] = useState({});
  const [change, setChange] = useState("");
  const [error, setError] = useState("");
  const api = {
    key: "02006ca25d05e7d570884d0a06ae1ac0",
    url: "https://api.openweathermap.org/data/2.5/weather",
  };

  function getWeather() {
    fetch(`${api.url}?q=${change}&appid=${api.key}&units=metric`)
      .then((res) => res.json())
      .then((data) => {
        if (data.cod === "404") {
          setError("City not found ❌");
          setWeather({});
        } else {
          setWeather(data);
          setError("");
        }
      })
      .catch(() => setError("Error fetching data ❌"));
  }

  const getWeatherClass = () => {
    if (!weather.weather) return "default";
    const condition = weather.weather[0].main.toLowerCase();
    if (condition.includes("cloud")) return "cloudy";
    if (condition.includes("rain")) return "rainy";
    if (condition.includes("wind")) return "windy";
    if (condition.includes("snow")) return "snowy";
    if (condition.includes("clear")) return "sunny";
    return "default";
  };

  return (
    <div className={`weather-container ${getWeatherClass()}`}>
      <div className="weather-box">
        <h1 className="title">Weather Search</h1>
        <div className="input-section">
          <input
            type="text"
            placeholder="Enter City"
            onChange={(e) => setChange(e.target.value)}
          />
          <button onClick={getWeather}>Search</button>
        </div>

        {error && <p className="error">{error}</p>}

        {weather.main ? (
          <div className="weather-info">
            <h2>{weather.name}</h2>
            <p className="temp">🌡 {weather.main.temp} °C</p>
            <p>☁ {weather.weather[0].description}</p>
            <p>💧 Humidity: {weather.main.humidity}%</p>
          </div>
        ) : !error ? (
          <p className="hint">Enter a city and click search</p>
        ) : null}
      </div>
    </div>
  );
};

export default SearchWeather;
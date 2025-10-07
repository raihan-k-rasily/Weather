import './App.css';
import { useState, useRef } from 'react';
import useFetch from './useFetch';

function App() {
  const inputElement = useRef();
  const [city, setCity] = useState('');

  const weather = useFetch(
    city
      ? `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=8ac5c4d57ba6a4b3dfcf622700447b1e&units=metric`
      : null
  );

  const getWeather = (e) => {
    e.preventDefault();
    setCity(inputElement.current.value.trim());
  };

  return (
    <div id="container">
      <h1 className="title">🌤 WEATHER TELECAST</h1>

      <form id="weather-form" onSubmit={getWeather}>
        <input
          ref={inputElement}
          type="text"
          placeholder="Enter a City"
          className="search-input"
        />
        <button type="submit" className="search-button">
          Search
        </button>
      </form>

      {weather && weather.main && (
        <div className="weather-info">
          <h2>{weather.name}</h2>
          <p>🌡 Temperature: {weather.main.temp}°C</p>
          <p>☁ Weather: {weather.weather[0].description}</p>
        </div>
      )}
    </div>
  );
}

export default App;

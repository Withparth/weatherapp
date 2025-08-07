import axios from "axios";
import { useEffect, useState } from "react";

const Weather = () => {
  const [weather, setWeather] = useState(null);

  useEffect(() => {
    const fetchWeather = async () => {
      try {
        const res = await axios.get(
          `https://api.weatherapi.com/v1/current.json?key=cc002748b9c2a66a966f43887d412120&q=Mumbai`
        );
        setWeather(res.data);
      } catch (error) {
        console.error("Error fetching weather:", error);
      }
    };

    fetchWeather();
  }, []);

  if (!weather) return <p>Loading weather...</p>;

  return (
    <div>
      <h1>Weather in {weather.location.name}</h1>
      <p>Temperature: {weather.current.temp_c}°C</p>
      <p>Condition: {weather.current.condition.text}</p>
      <img src={weather.current.condition.icon} alt="weather-icon" />
    </div>
  );
};

export default Weather;

"use client";
import axios from "axios";
import { useState } from "react";

const Weather = () => {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const fetchWeather = async (e) => {
    e.preventDefault();
    if (!city) return;

    const key = "708b7bdacc7d4fd2bc5174437242605";
    const url = `https://api.weatherapi.com/v1/current.json?key=${key}&q=${city}&aqi=yes`;

    try {
      setLoading(true);
      setError("");
      const res = await axios.get(url);
      setWeather(res.data);
      console.log(res.data);
    } catch (err) {
      setError("City not found or API error.");
      setWeather(null);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white flex items-center justify-center px-4 py-8">
      <div className="w-full max-w-6xl bg-white/10 border border-white/20 rounded-xl p-6 backdrop-blur-lg shadow-xl space-y-6">
        <h1 className="text-2xl sm:text-3xl font-bold text-center">🌐 Weather Dashboard</h1>

        <form onSubmit={fetchWeather} className="flex flex-col sm:flex-row gap-3 sm:gap-4 items-center">
          <input
            type="text"
            placeholder="Enter city name"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            className="w-full sm:flex-1 px-4 py-2 rounded-md text-black focus:outline-none"
          />
          <button
            type="submit"
            className="w-full sm:w-auto px-4 py-2 bg-white text-black rounded-md hover:bg-gray-200 transition"
          >
            Search
          </button>
        </form>

        {loading && <p className="text-center">Loading...</p>}
        {error && <p className="text-center text-red-400">{error}</p>}

        {weather && (
          <div className="space-y-6">
            <div className="flex flex-col lg:flex-row justify-between items-center gap-6">
              <div className="text-center lg:text-left">
                <h2 className="text-xl sm:text-2xl font-semibold">
                  {weather.location.name}, {weather.location.region}
                </h2>
                <p className="text-sm text-gray-300">{weather.location.country}</p>
                <p className="text-gray-400 text-sm">
                  Timezone: {weather.location.tz_id}
                </p>
                <p className="text-sm text-gray-400">
                  Local Time: {weather.location.localtime}
                </p>
                <p className="text-sm text-gray-400">
                  Coordinates: {weather.location.lat}, {weather.location.lon}
                </p>
              </div>
              <div className="flex items-center gap-4">
                <img
                  src={`https:${weather.current.condition.icon}`}
                  alt="icon"
                  className="w-14 sm:w-16"
                />
                <div>
                  <p className="text-3xl sm:text-4xl font-bold">{weather.current.temp_c}°C</p>
                  <p className="text-gray-300 text-sm">
                    {weather.current.condition.text} —{" "}
                    {weather.current.is_day ? "Day" : "Night"}
                  </p>
                  <p className="text-xs text-gray-400">
                    Last updated: {weather.current.last_updated}
                  </p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 text-sm sm:text-base">
              <div className="bg-white/10 p-4 rounded-lg">
                <p><strong>Feels Like:</strong> {weather.current.feelslike_c}°C</p>
                <p><strong>Dew Point:</strong> {weather.current.dewpoint_c ?? "N/A"}°C</p>
                <p><strong>Heat Index:</strong> {weather.current.heatindex_c ?? "N/A"}°C</p>
                <p><strong>Wind Chill:</strong> {weather.current.windchill_c ?? "N/A"}°C</p>
              </div>


              <div className="bg-white/10 p-4 rounded-lg">
                <p><strong>Wind:</strong> {weather.current.wind_kph} kph ({weather.current.wind_dir})</p>
                <p><strong>Wind Degree:</strong> {weather.current.wind_degree}°</p>
                <p><strong>Gusts:</strong> {weather.current.gust_kph} kph</p>
                <p><strong>Visibility:</strong> {weather.current.vis_km} km</p>
              </div>


              <div className="bg-white/10 p-4 rounded-lg">
                <p><strong>Pressure:</strong> {weather.current.pressure_mb} mb</p>
                <p><strong>Precipitation:</strong> {weather.current.precip_mm} mm</p>
                <p><strong>Humidity:</strong> {weather.current.humidity}%</p>
                <p><strong>UV Index:</strong> {weather.current.uv}</p>
              </div>


              <div className="bg-white/10 p-4 rounded-lg sm:col-span-2 lg:col-span-3">
                <p><strong>Cloud Cover:</strong> {weather.current.cloud}%</p>
                <h3 className="font-semibold mt-2 mb-1">Air Quality:</h3>
                <p>CO: {weather.current.air_quality?.co?.toFixed(2) ?? "N/A"}</p>
                <p>NO₂: {weather.current.air_quality?.no2?.toFixed(2) ?? "N/A"}</p>
                <p>O₃: {weather.current.air_quality?.o3?.toFixed(2) ?? "N/A"}</p>
                <p>SO₂: {weather.current.air_quality?.so2?.toFixed(2) ?? "N/A"}</p>
                <p>PM2.5: {weather.current.air_quality?.pm2_5?.toFixed(2) ?? "N/A"}</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Weather;

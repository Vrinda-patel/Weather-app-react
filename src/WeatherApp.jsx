import { useState } from "react";
import SearchBox from "./components/SearchBox";
import InfoBox from "./components/InfoBox";
import "./styles/weather.css";

export default function WeatherApp() {
  const [weatherInfo, setWeatherInfo] = useState({
    city: "Indore",
    feelsLike: 34.63,
    humidity: 1009,
    temp: 37.12,
    tempMax: 37.12,
    tempMin: 37.12,
    weather: "overcast clouds",
  });

  let updateInfo = (newInfo) => {
    setWeatherInfo(newInfo);
  };

  return (
    <div className="weather-container">
      <h1>🌦️ Weather App</h1>

      <SearchBox updateInfo={updateInfo} />

      <InfoBox info={weatherInfo} />
    </div>
  );
}

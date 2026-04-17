import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import { useState } from "react";

export default function SearchBox({ updateInfo }) {
  let [city, setCity] = useState("");

  const Api_url = "https://api.openweathermap.org/data/2.5/weather"
  const Api_key = "8121816123b3891abfc7fbc264809440"

  let getweatherInfo = async () => {
    let response = await fetch(
      `${Api_url}?q=${city}&appid=${Api_key}&units=metric`
    );
    let jsonResponse = await response.json();

    let result = {
      city: city,
      temp: jsonResponse.main.temp,
      tempMin: jsonResponse.main.temp_min,
      tempMax: jsonResponse.main.temp_max,
      humidity: jsonResponse.main.humidity,
      feelsLike: jsonResponse.main.feels_like,
      weather: jsonResponse.weather[0].description,
    };

    return result;
  };

  let handleSubmit = async (event) => {
    event.preventDefault();
    let newInfo = await getweatherInfo();
    updateInfo(newInfo);
    setCity("");
  };

  return (
    <form className="search-form" onSubmit={handleSubmit}>
      <TextField
        label="Enter City"
        variant="outlined"
        value={city}
        onChange={(e) => setCity(e.target.value)}
        fullWidth
      />

      <Button variant="contained" type="submit">
        Search
      </Button>
    </form>
  );
}
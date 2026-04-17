import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import CardMedia from "@mui/material/CardMedia";
import Typography from "@mui/material/Typography";

import ThunderstormIcon from "@mui/icons-material/Thunderstorm";
import AcUnitIcon from "@mui/icons-material/AcUnit";
import WbSunnyIcon from "@mui/icons-material/WbSunny";

export default function InfoBox({ info }) {
  let cold_url = "https://images.unsplash.com/photo-1453306458620-5bbef13a5bca";
  let hot_url = 
  "https://media.istockphoto.com/id/856939024/photo/cracked-earth-soil-sunset-landscape.jpg?s=1024x1024&w=is&k=20&c=u_8VMQt8kZ9OoMqGygaHKMUN0y-Hk9JXJm-9LhSpZGY="
  let rain_url = 
  "https://images.unsplash.com/photo-1619260584294-8a4e63f5ade5";

  return (
    <div className="card-container">
      <Card sx={{ maxWidth: 345, borderRadius: 3 }}>
        <CardMedia
          component="img"
          height="160"
          image={
            info.humidity > 80 ? rain_url : info.temp > 20 ? hot_url : cold_url
          }
        />

        <CardContent>
          <Typography variant="h5">
            {info.city}{""}
            {info.humidity > 80 ? (
              <ThunderstormIcon />
            ) : info.temp > 20 ? (
              <WbSunnyIcon />
            ) : (
              <AcUnitIcon />
            )}
          </Typography>

          <Typography component="div" variant="body2" color="text.secondary">
            <div>🌡 Temp: {info.temp}°C</div>
            <div>⬆ Max Temp: {info.tempMax}°C</div>
            <div>⬇ Min Temp: {info.tempMin}°C</div>
            <div>💧 Humidity: {info.humidity}</div>
            <div>
             Weather: {info.weather}
            </div>
            <div>Feels like: {info.feelsLike}°C</div>
          </Typography>
        </CardContent>
      </Card>
    </div>
  );
}

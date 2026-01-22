  
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import CardMedia from "@mui/material/CardMedia";
import Typography from "@mui/material/Typography";
import "./InfoBox.css";

export default function InfoBox({ info }) {

  
  if (!info) {
    return null;   
  }

  let imageUrl =
    "https://images.unsplash.com/photo-1501973801540-537f08ccae7b";

  let weatherIcon = "☁️";

  if (info.weather && info.weather.includes("rain")) {
    imageUrl =
      "https://images.unsplash.com/photo-1501594907352-04cda38ebc29";
    weatherIcon = "🌧️";
  } else if (info.temp > 30) {
    imageUrl =
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e";
    weatherIcon = "☀️";
  } else if (info.temp < 15) {
    imageUrl =
      "https://images.unsplash.com/photo-1483728642387-6c3bdd6c93e5";
    weatherIcon = "❄️";
  }

  return (
    <div className="InfoBox">
      <div className="cardContainer">
        <Card sx={{ maxWidth: 345 }}>
          <CardMedia sx={{ height: 180 }} image={imageUrl} />

<CardContent>
  <Typography variant="h5">
    {info.city} {weatherIcon}
  </Typography>

  <Typography variant="body2" component="div">
    🌡️ Temp: {info.temp}°C<br />
    💧 Humidity: {info.humidity}%<br />
    ⬇️ Min: {info.tempMin}°C<br />
    ⬆️ Max: {info.tempMax}°C<br />
    Weather: {info.weather}<br />
    Feels Like: {info.feelsLike}°C
  </Typography>
</CardContent>
        </Card>
      </div>
    </div>
  );
}
// import Card from "@mui/material/Card";
// import CardContent from "@mui/material/CardContent";
// import Typography from "@mui/material/Typography";
// import "./InfoBox.css";

// export default function InfoBox({ info }) {



//   if (!info) return null;   

//   return (
//     <div className="InfoBox">
//       <Card sx={{ maxWidth: 345 }}>
//         <CardContent>
//           <Typography variant="h5">
//             {info.city}
//           </Typography>

//           <Typography>
//             Temperature: {info.temp}°C
//           </Typography>
//           <Typography>
//             Min: {info.tempMin}°C | Max: {info.tempMax}°C
//           </Typography>
//           <Typography>
//             Humidity: {info.humidity}%
//           </Typography>
//           <Typography>
//             Feels Like: {info.feelsLike}°C
//           </Typography>
//           <Typography>
//             Weather: {info.weather}
//           </Typography>
//         </CardContent>
//       </Card>
//     </div>
//   );
// }



import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import CardMedia from "@mui/material/CardMedia";
import Typography from "@mui/material/Typography";
import "./InfoBox.css";

export default function InfoBox({ info }) {

  // 🔴 VERY IMPORTANT GUARD
  if (!info) {
    return null;   // page blank nai thase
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

            <Typography variant="body2">
              <p>🌡️ Temp: {info.temp}°C</p>
              <p>💧 Humidity: {info.humidity}%</p>
              <p>⬇️ Min: {info.tempMin}°C</p>
              <p>⬆️ Max: {info.tempMax}°C</p>
              <p>Weather: {info.weather}</p>
              <p>Feels Like: {info.feelsLike}°C</p>
            </Typography>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
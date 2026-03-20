import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import CardActionArea from '@mui/material/CardActionArea';
import "./InfoBox.css"
import SunnyIcon from '@mui/icons-material/Sunny';
import AcUnitIcon from '@mui/icons-material/AcUnit';
import ThunderstormIcon from '@mui/icons-material/Thunderstorm';
export default function InfoBox({info}){
    const HOT_URL="https://images.unsplash.com/uploads/14121010130570e22bcdf/e1730efe?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8aG90JTIwc3VtbWVyfGVufDB8fDB8fHww";
    const COLD_URL="https://plus.unsplash.com/premium_photo-1673455002870-9c44aa3ed870?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTN8fGNvbGQlMjB3aW50ZXJ8ZW58MHx8MHx8fDA%3D";
    const RAIN_URL="https://images.unsplash.com/photo-1603262439120-3e17d13bab3f?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTB8fHJhaW4lMjB3ZWF0aGVyfGVufDB8fDB8fHww";
    return(
        <div className='InfoBox'>
           
            <div className='card'>
            <Card sx={{ maxWidth: 345 }}>
      <CardActionArea>
        <CardMedia
          component="img"
          height="140"
          image={info.humidity>80?RAIN_URL:info.temp>15?HOT_URL:COLD_URL}
          alt="green iguana"
        />
        <CardContent>
          <Typography gutterBottom variant="h5" component="div">
          {info.humidity>80?<ThunderstormIcon/>:info.temp>15?<SunnyIcon/>:<AcUnitIcon/>}  {info.city}
          </Typography>
          <Typography variant="body2" sx={{ color: 'text.secondary' }}>
           
          <p>temperature={info.temp}&deg;c</p>
          <p>Humidity={info.humidity}%</p>
          <p>Min Temp={info.tempmin}&deg;c</p>  
          <p>Max Temp={info.tempmax}&deg;c</p>
          <p>The weather can be described as,<i>{info.weather}</i> and feels like
          {info.feelsLike}&deg;c</p>

          </Typography>
        </CardContent>
      </CardActionArea>
    </Card>
        </div>
        </div>
    )
}
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import "./SearchBox.css";
import { useState } from 'react';
export default function SearchBox({updateInfo}){
let [city,setCity]=useState("");
let [error,setError]=useState(false);

    const API_URL="https://api.openweathermap.org/data/2.5/weather";
    const API_KEY="6aa3c95d7c6e715134bd3a7bf5a81a6a";

    let getWeatherInfo=async()=>{
        try{ let response=await fetch(`${API_URL}?q=${city}&appid=${API_KEY}&units=metric`);
        let jsonResponse=await response.json();
        console.log(jsonResponse);
        let result={
            city:jsonResponse.name,
            temp:jsonResponse.main.temp,
            tempmin:jsonResponse.main.temp_min,
            tempmax:jsonResponse.main.temp_max,
            humidity:jsonResponse.main.humidity,
            feelsLike:jsonResponse.main.feels_like,
            weather:jsonResponse.weather[0].description,
        }
        console.log(result);
        return result;}
        catch(err){
throw err;
       }
       
    };

let handleChange=(event)=>{
    setCity(event.target.value);
}

let handleSubmit=async(event)=>{
    try{
         event.preventDefault();
    console.log("Form Submitted",city);
    setCity("");
  let newInfo= await getWeatherInfo();
    updateInfo(newInfo);
    }
    catch(err){
        setError(true);
    }
   
}
    return(
        <div className='searchbox'>
        <h3>Search for the weather</h3>
        <form onSubmit={handleSubmit}>
            <TextField id="city" label="City Name" 
            variant="outlined" 
            required value={city}
            onChange={handleChange} />
            <br /><br />
            <Button variant="contained" type='submit'>Search</Button>
            {error && <p style={{color:"red"}}>no such city exits</p>}
        </form> 
        </div>
    )
}
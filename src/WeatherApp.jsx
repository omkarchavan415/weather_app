import InfoBox from "./infoBox";
import SearchBox from "./SearchBox";
import { useState } from "react";

export default function WeatherApp(){
    const [weatherInfo,setWeatherInfo]=useState({
        city:"Delhi",
      feelsLike: 9.41,
    humidity: 41,
    temp: 11.17,
    tempmax: 12.13,
    tempmin: 10.44,
    weather: "overcast clouds",
    })
    let updateInfo=(newInfo)=>{
        setWeatherInfo(newInfo);
    }
    return(
        <div style={{textAlign:"center"}}>
            <h2 style={{ paddingTop:"20px"}}>Weather App by Delta</h2>
            <SearchBox updateInfo={updateInfo}/>
            <InfoBox info={weatherInfo}/>
        </div>
    )
}

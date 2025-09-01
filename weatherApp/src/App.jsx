import React from "react"
import { useState,useEffect } from "react"
import './App.css';

export default function App(){
  const [city,setCity]=useState("Delhi");
  const [temp,setTemp]=useState(0);
  const [weatherData, setWeatherData] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      //fetching city cordinates
      const cityResp=await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${city}`)
      const cityData=await cityResp.json();
      
      if (cityData.results && cityData.results.length > 0) {
        let latitude=cityData.results[0].latitude;
        let longitude= cityData.results[0].longitude;
        
        //fetching weather data
        const weatherResp = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true`);
        const weatherJson = await weatherResp.json();
        setTemp(weatherJson.current_weather.temperature);
        setWeatherData({
            elevation: weatherJson.elevation,
            windspeed: weatherJson.current_weather.windspeed,
            winddirection: weatherJson.current_weather.winddirection
        });
      }
    };

    fetchData();
  }, [city]);

    return <>
    <div className="weather-app">
        <select name="city" id="cityName" value={city} onChange={(e=>setCity(e.target.value))}>
         <option value="Chennai">Chennai</option>
         <option value="Delhi">Delhi</option>
         <option value="Kolkata">Kolkata</option>
         <option value="Mumbai">Mumbai</option>
         <option value="Banglore">Banglore</option>
         <option value="Chandigarh">Chandigarh</option>
         <option value="Patna">Patna</option>
        </select>
        <h2 id="temp">{temp}°C</h2>
        {weatherData && (
          <div className="weather-details">
            <div className="detail-item">
              <p>Wind Speed</p>
              <p>{weatherData.windspeed} km/h</p>
            </div>
            <div className="detail-item">
              <p>Elevation</p>
              <p>{weatherData.elevation} m</p>
            </div>
            <div className="detail-item">
              <p>Wind Direction</p>
              <p>{weatherData.winddirection}°</p>
            </div>
          </div>
        )}
    </div>
 </>
};
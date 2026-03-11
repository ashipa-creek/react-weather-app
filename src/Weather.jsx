import React, { useRef, useState } from "react";
import axios from "axios";

function Weather(){

  const city = useRef();
  const [weather,setWeather] = useState(null);

  const api_key = import.meta.env.VITE_WEATHER_API_KEY;

  const handleSearch = async () => {

    const cityName = city.current.value;

    if(cityName === ""){
      alert("Enter city name");
      return;
    }

    try{

      const res = await axios.get(
        `https://api.openweathermap.org/data/2.5/weather?q=${cityName}&units=metric&appid=${api_key}`
      );

      setWeather(res.data);

    }
    catch(error){
    alert("City not found or API key not active");
    console.log(error);
    }

  };

  return(
    <div className="app">

      <h1 className="title">Weather Forecast</h1>

      <div className="searchBar">
        <input type="search" ref={city} placeholder="Search city"/>
        <button onClick={handleSearch}>Check</button>
      </div>

      {weather && (
        <div className="weatherCard">

          <h2>{weather.name}</h2>

          <div className="weatherDetails">
            <p>Temperature : {weather.main.temp} °C</p>
            <p>Humidity : {weather.main.humidity}%</p>
            <p>Weather : {weather.weather[0].description}</p>
            <p>Wind : {weather.wind.speed} m/s</p>
          </div>

        </div>
      )}

    </div>
  )

}

export default Weather;
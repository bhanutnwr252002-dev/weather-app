import React, { useEffect, useRef } from 'react'
import './Weather.css'
import find from '../../assets/search.png'
import humidity from '../../assets/humidity.png'
import wind from '../../assets/wind.png'
const Weather = ({weatherData,setWeatherData}) => {
  const inputRef = useRef();
  const search = async (city) => {
    if(!city) return alert("Enter city name")
    try{
      const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${import.meta.env.VITE_APP_ID}`;
      const response = await fetch(url);
      const data = await response.json();

      if(!response.ok){
        alert(data.message);
        return; 
      }

      console.log("RAW WEATHER API:", data)

      setWeatherData(data)
    }catch(error){
      setWeatherData(null);
      console.error("Error in fetching weather data")
    }
  }
  useEffect(()=>{
    if(!weatherData){
      search("London");
    }
  },[])
  return (
    <div className='card'>
      <div className="search-bar">
        <input ref={inputRef} type="text" placeholder='Search'/>
        <img src={find} alt="" onClick={()=>search(inputRef.current.value)} />
      </div>
      {weatherData?<>
        <img src={weatherData.icon} alt="" className='weather-icon' />
        <p className='condition'>{weatherData.weather}</p>
        <p className='temperature big-value '>{weatherData.temperature}°C</p>
        <p className='location medium-text'>{weatherData.location}</p>
        <div className="weather-data label-text">
          <div className="col">
            <img src={humidity} alt="" />
            <div>
              <p>{weatherData.humidity} %</p>
              <span>Humidity</span>
            </div>
          </div>
          <div className="col">
            <img src={wind} alt="" />
            <div>
              <p>{weatherData.windSpeed} Km/h</p>
              <span>Wind Speed</span>
            </div>
          </div>
        </div>
      </>:<></>}
    </div>
  )
}

export default Weather

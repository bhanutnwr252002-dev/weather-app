import React from 'react'
import './Details.css'
const Details = ({weatherData,rawData}) => {
  if(!weatherData || !rawData){
    return <p>Search for a city first</p>
  }
  const formatTime = (timestamp) => {
    const date = new Date(timestamp*1000)
    return date.toLocaleTimeString("en-US",{
      hour: "2-digit",
      minute: "2-digit",
    })
  }
  return (
    <div className='details-wrap'>
      <h1 className='page-title details-title'>Weather Details</h1>
      <div className="details-main">
        <div>
          <span>Location</span>
          <strong>{rawData.name}, {rawData.sys.country}</strong>
        </div>
        <div className='feels-like'>
          <img src={weatherData.icon} alt="" />
          <div>
            <span>Feels Like</span>
            <strong>
              {Math.floor(rawData.main.feels_like)}°C
            </strong>
          </div>
        </div>
      </div>
      <div className="details-temps">
        <div>
          <span>Min Temp</span>
          <strong>{Math.floor(rawData.main.temp_min)}°C</strong>
        </div>
        <div>
          <span>Max Temp</span>
          <strong>{Math.floor(rawData.main.temp_max)}°C</strong>
        </div>
        <div>
          <span>Pressure</span>
          <strong>{rawData.main.pressure} hPa</strong>
        </div>
        <div>
          <span>Humidity</span>
          <strong>{rawData.main.humidity}%</strong>
        </div>
        <div>
          <span>Visibility</span>
          <strong>{rawData.visibility / 1000} km</strong>
        </div>
        <div>
          <span>Cloudiness</span>
          <strong>{rawData.clouds.all}%</strong>
        </div>
        <div>
          <span>Wind Speed</span>
          <strong>{rawData.wind.speed} m/s</strong>
        </div>
        <div>
          <span>Wind Direction</span>
          <strong>{rawData.wind.deg}°</strong>
        </div>
        <div>
          <span>Sunrise</span>
          <strong>{formatTime(rawData.sys.sunrise)}</strong>
        </div>
        <div>
          <span>Sunset</span>
          <strong>{formatTime(rawData.sys.sunset)}</strong>
        </div>
      </div>
    </div>
  )
}

export default Details

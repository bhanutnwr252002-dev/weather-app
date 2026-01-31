import React, { useEffect, useState } from 'react'
import './Forecast.css'
const Forecast = ({weatherData}) => {
  const [forecastData,setForecastData] = useState(null)
  useEffect(()=>{
    if(!weatherData?.coord) return
    const {lat,lon} = weatherData.coord
    fetchForecast(lat,lon)
  },[weatherData])
  const fetchForecast = async (lat,lon) => {
    try{
      const url = `https://api.openweathermap.org/data/2.5/forecast?lat=${lat}&lon=${lon}&units=metric&appid=${import.meta.env.VITE_APP_ID}`;
      const res = await fetch(url)
      const data = await res.json()

      console.log("Forecast API:",data)
      
      const dailyForecast = data.list.filter((item,index,self)=>{
        const date = item.dt_txt.split(" ")[0]
        return index === self.findIndex(
          d => d.dt_txt.split(" ")[0] === date
        )
      })
      setForecastData(dailyForecast.slice(0,7))

    }catch(error){
      console.error("Error fetching forecast data")
    }
  }
  const getDayName = (dateString) => {
    const date = new Date(dateString)
    return date.toLocaleDateString("en-US",{weekday:"long"})
  }
  const getFormattedDate = (dateString) => {
    const date = new Date(dateString)
    return date.toLocaleDateString("en-US",{
      day: "numeric",
      month: "short",
      year: "numeric",
    })
  }
  return (
    <div className='forecast-wrap'>
      <h1 className='page-title forecast-title'>Forecast</h1>
      {!weatherData && <p>Search for a city first</p> }
      {!forecastData && weatherData && <p>Loading forecast...</p> }
      {forecastData && (
        <div className='forecast-scroll'>
          {forecastData.map((item,index)=>(
            <div className='forecast-card' key={index}>
              <h3>
                {index === 0
                  ? "Today"
                  : index === 1
                  ? "Tomorrow"
                  : getDayName(item.dt_txt)
                } 
              </h3>
              <p className="date">
                {getFormattedDate(item.dt_txt)}
              </p>
              <img src={`https://openweathermap.org/img/wn/${item.weather[0].icon}@2x.png`} alt="" />
              <p className='temp'>
                {Math.floor(item.main.temp)}°C
              </p>
              <p className='cond'>
                {item.weather[0].description}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default Forecast

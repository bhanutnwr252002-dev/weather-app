import React, { useEffect, useState } from 'react'
import './AQI.css'
const AQI = ({weatherData}) => {
  const [aqiData,setAqiData] = useState(null);
  useEffect(()=>{
    if(!weatherData?.coord) return
    const {lat,lon} = weatherData.coord
    fetchAQIData(lat,lon)
  },[weatherData])
  const fetchAQIData = async (lat,lon) => {
    try{
      const url = `https://api.openweathermap.org/data/2.5/air_pollution?lat=${lat}&lon=${lon}&appid=${import.meta.env.VITE_APP_ID}`;
      const res = await fetch(url);
      const data = await res.json();
      console.log("AQI API",data)
      setAqiData(data.list[0])
    }catch(error){
      console.error("Error in fetching weather data")
    }
  }
  const getAQIInfo = (aqi) => {
    switch (aqi) {
      case 1:
        return {label:"Good",color:"#00e400"}
      case 2:
        return {label:"Satisfactory",color:"goldenrod"}      
      case 3:
        return {label:"Moderate",color:"#ff7e00"}      
      case 4:
        return {label:"Poor",color:"red"}      
      case 5:
        return {label:"Very Poor",color:"#a100ff"}      
      default:
        return {label:"Unknown",color:"gray"}
    }
  }
  let aqiLabel = ""
  let aqiColor = ""
  if(aqiData){
    const info = getAQIInfo(aqiData.main.aqi)
    aqiLabel = info.label
    aqiColor = info.color
  }
  return (
    <div className='card'>
      {!weatherData && <p>Search for a city first</p> }
      {aqiData && (
        <>
          <h1 className='page-title aqi-title'>Air Quality</h1>
          <div className="aqi-score">
            <div className="aqi-value" style={{color:aqiColor}}>{aqiData.main.aqi}</div>
            <div className='aqi-label' style={{color:aqiColor}}>{aqiLabel}</div>
          </div>
          <div className="aqi-grid">
            <div className="aqi-item">
              <strong>{aqiData.components.pm2_5}</strong>
              <span>PM2.5</span>
            </div>
            <div className="aqi-item">
              <strong>{aqiData.components.pm10}</strong>
              <span>PM10</span>
            </div>
            <div className="aqi-item">
              <strong>{aqiData.components.co}</strong>
              <span>CO</span>
            </div>          
            <div className="aqi-item">
              <strong>{aqiData.components.no2}</strong>
              <span>NO₂</span>
            </div>          
            <div className="aqi-item">
              <strong>{aqiData.components.so2}</strong>
              <span>SO₂</span>
            </div>          
            <div className="aqi-item">
              <strong>{aqiData.components.o3}</strong>
              <span>O₃</span>
            </div>
          </div>
        </>
      )}
    </div>
  )
}

export default AQI

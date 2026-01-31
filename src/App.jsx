import React, { useMemo, useState } from 'react'
import Weather from './pages/Weather/Weather'
import { Route, Routes } from 'react-router-dom'
import Navbar from './components/Navbar'
import AQI from './pages/AQI/AQI'
import Details from './pages/Details/Details'
import Forecast from './pages/Forecast/Forecast'
import Map from './pages/Map/Map'

const App = () => {
  const [weatherData,setWeatherData] = useState(null)
  const weatherUIData = useMemo(()=>{
    if(!weatherData) return null

    return {
      location: weatherData.name,
      temperature: Math.floor(weatherData.main.temp),
      humidity: weatherData.main.humidity,
      windSpeed: weatherData.wind.speed,
      condition: weatherData.weather[0].description,
      icon: `https://openweathermap.org/img/wn/${weatherData.weather[0].icon}@2x.png`,
    }
  },[weatherData])

  return (
    <div className='app'>
      <Navbar />
      <main className="page">
        <Routes>
          <Route path='/' element={
            <Weather
              weatherData={weatherUIData}
              setWeatherData={setWeatherData}
          />
          } />
          <Route path='/aqi' element={<AQI weatherData={weatherData} />} />
          <Route path='/details' element={<Details weatherData={weatherUIData} rawData={weatherData} />} />
          <Route path='/forecast' element={<Forecast weatherData={weatherData} />} />
          <Route path='/map' element={<Map weatherData={weatherData} />} />
        </Routes>
      </main>
    </div>
  )
}

export default App

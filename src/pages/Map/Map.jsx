import React, { useState } from 'react'
import './Map.css'
import { MapContainer, TileLayer } from 'react-leaflet'
const Map = ({weatherData}) => {
  const lat = weatherData?.coord?.lat || 51.5074;
  const lon = weatherData?.coord?.lon || -0.1278;
  const [layers,setLayers] = useState({
    clouds: true,
    rain: false,
    temp: false,
    wind: false,
  });
  const toggleLayer = (layer) => {
    setLayers((prev)=>({...prev,[layer]: !prev[layer]}));
  };
  return (
      <div className='map-wrap'>
        <h1 className="page-title">Weather Map</h1>
          <div className="layer-controls">
            <label>
              <input type="checkbox" checked={layers.clouds} onChange={()=>toggleLayer("clouds")} />
              Clouds
            </label>
            <label>
              <input type="checkbox" checked={layers.rain} onChange={()=>toggleLayer("rain")} />
              Rain
            </label>
            <label>
              <input type="checkbox" checked={layers.temp} onChange={()=>toggleLayer("temp")} />
              Temp
            </label>
            <label>
              <input type="checkbox" checked={layers.wind} onChange={()=>toggleLayer("wind")} />
              Wind
            </label>
          </div>
          <div className="map-center">
            <MapContainer 
              center={[lat,lon]}
              zoom={6}
              scrollWheelZoom={true}
              style={{height:"500px",width: "100%"}}
            >
              <TileLayer url='https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png' />
              {layers.clouds && <TileLayer url={`https://tile.openweathermap.org/map/clouds_new/{z}/{x}/{y}.png?appid=${import.meta.env.VITE_APP_ID}`} />}
              {layers.rain && <TileLayer url={`https://tile.openweathermap.org/map/precipitation_new/{z}/{x}/{y}.png?appid=${import.meta.env.VITE_APP_ID}`} />}
              {layers.temp && <TileLayer url={`https://tile.openweathermap.org/map/temp_new/{z}/{x}/{y}.png?appid=${import.meta.env.VITE_APP_ID}`} />}
              {layers.wind && <TileLayer url={`https://tile.openweathermap.org/map/wind_new/{z}/{x}/{y}.png?appid=${import.meta.env.VITE_APP_ID}`} />}
            </MapContainer>
        </div>
      </div>
  )
}

export default Map

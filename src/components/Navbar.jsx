import React from 'react'
import { NavLink } from 'react-router-dom'
import './Navbar.css'
const Navbar = () => {
  return (
    <header>
      <nav>
          <NavLink to="/" >Weather</NavLink>
          <NavLink to="/aqi" >AQI</NavLink>
          <NavLink to="/details" >Details</NavLink>
          <NavLink to="/forecast" >Forecast</NavLink>
          <NavLink to="/map" >Map</NavLink>
      </nav>
    </header>
  )
}

export default Navbar

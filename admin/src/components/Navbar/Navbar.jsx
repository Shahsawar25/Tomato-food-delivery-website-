import React from 'react'
import './Navbar.css'
import { assets } from '../../assets/assets'

const Navbar = () => {
  return (
     <div className='navbar'>
      <img className="logo" src={assets.logo} alt="logo" />
      <img className='profifle' src={assets.profile_image} alt="prfile image" />
      
    </div>
    
  )
}

export default Navbar

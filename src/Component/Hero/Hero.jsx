import React from 'react'
import './Hero.css'
import { BsAirplane } from "react-icons/bs";
import { BsArrowRight } from "react-icons/bs";
const Hero = () => {
  
  return (
    <div className='hero Container' name='hero' id='hero'>

     <div className='text'>
      <h1>We Ensure better eduction for a better World</h1>
      <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Cumque nihil error, exercitationem arc
        hitecto illum quis voluptate et hic modi. Dicta minus repudiandae aperiam 
      </p>
      <button className='btn1'>Explore Me <span><BsArrowRight /></span></button>
     </div>

    </div>
  )
}

export default Hero

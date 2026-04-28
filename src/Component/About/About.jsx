import React from 'react'
import './About.css'
import About_img from '../../../src/assets/About-img.webp'
import { FaPlayCircle } from "react-icons/fa";
const About = () => {
  return (
    <div className='about' id='about' name='about'>
        <div className="about-left">
            <img src={About_img} alt="" />
      <i><FaPlayCircle/></i>
        </div>
        <div className="about-right">
            <h3>About university</h3>
            <h2>Nuturing Tommorrow's Leader Today</h2>
            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Ipsam officia iure a earum necessitatibus quaerat ipsum saepe aliquam, eum, eos pariatur illum excepturi, sint fugit esse soluta nisi architecto laboriosam!</p>
        </div>
      
    </div>
  )
}

export default About

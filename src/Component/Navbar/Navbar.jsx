import React, { useEffect, useState } from 'react'
import './Navbar.css'
import logo from '../../assets/logo-2.avif'
import { Link, Element } from 'react-scroll';
import { NavLink } from "react-router-dom";

const Navbar = () => {

 const [Sticky,setSticky]=useState(false)
 useEffect(()=>{
  window.addEventListener('scroll',()=>{
    window.scrollY > 50 ? setSticky(true) :setSticky(false)
  })
  
 },[])

//  const downloadCv=()=>{
//   const link=document.createElement("a");
//   link.href="/cv.pdf";
//   link.download="My-Cv.pdf"
//   link.click();
//  }

  return (
    <nav className={`Container ${Sticky? 'dark-nav' : '' }`}>
        
     <img src={logo} alt="" />
     
     <ul>
        <li><Link to='hero' smooth={true} offset={0} duration={500}>Home</Link> </li>
        <li><Link to='program' smooth={true} offset={-260} duration={500}>Program</Link></li>
        <li><Link to='about' smooth={true} offset={-150} duration={500}>About</Link></li>
        <li><Link to='campus' smooth={true} offset={-260} duration={500}>Campus</Link></li>
        <li><Link to='testi' smooth={true} offset={-260} duration={500}>Testimonilas</Link></li>
        <li><Link to='contact' smooth={true} offset={0} duration={500}><button className='btn'>Contct Us</button></Link></li>
     </ul>
    </nav>
  )
}

export default Navbar

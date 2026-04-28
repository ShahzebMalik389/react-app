import React from 'react'
import './Program.css'
import program_3 from '../../assets/program-3.webp'


import { IoBookSharp } from "react-icons/io5";
import { BsAsterisk } from "react-icons/bs";
import { BsBagFill } from "react-icons/bs";

const Program = () => {
  return (
    <div className='programs' name='program' id='program'>
      <div className="progarm">
       <img src={program_3} alt="" />
       <div className="icon">
        <IoBookSharp/> 
        <p>Gradution Progress</p>     
       </div>
      </div>

      <div className="progarm">
       <img src={program_3} alt="" />
       <div className="icon">
       <BsAsterisk />
        <p>Gradution Progress</p>
              
       </div>
       
      </div>
      <div className="progarm">
       <img src={program_3} alt="" />
       <div className="icon">
        <BsBagFill />
        <p>Gradution Progress</p>
              
       </div>
      </div>
    </div>
  )
}

export default Program

import React from 'react'
import './Campus.css'
import campus_img from '../../assets/program-2.jpg'
import campus_img1 from '../../assets/program-1.avif'
import { BsArrowRight } from "react-icons/bs";
const Campus = () => {
  return (
    <div className='campus' name='campus'>
        <div className="gallery">
          <img src={campus_img} alt="" />
          <img src={campus_img1} alt="" />
          <img src={campus_img} alt="" />
          <img src={campus_img1} alt="" />
        </div>
        <button className='btn dark-btn'>See More Here <span><BsArrowRight className='myarrow'/></span></button>
      
    </div>
  )
}

export default Campus;

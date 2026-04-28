import React, { useRef } from 'react'
import './Testi.css'
import { BsArrowLeft, BsArrowRight } from "react-icons/bs";
import { FaArrowLeft } from "react-icons/fa6";
import user_1 from '../../assets/user-1.jpg'
import user_2 from '../../assets/user-2.jpg'

const Testi = () => {

  const slider=useRef();
  let tx=0;
  const SlideForward=()=>{
    if(tx >-50){
      tx-=25;
    }
    slider.current.style.transform=`translateX(${tx}%)`
          
            }
            const SLiderBack=()=>{
               if(tx < 0){
               tx+=25;
    }
    slider.current.style.transform=`translateX(${tx}%)`
              
            }
  
  return (

    <div className='testi'>
        <i  onClick={SlideForward}>
          <BsArrowRight className='next-btn'/>
        </i>
         <i className='back'  onClick={SLiderBack}>
          <BsArrowLeft className='back-btn'/>
        </i>

        <div className="slider">
          <ul ref={slider}>
            <li>
              <div className="slide">
                   <div className="userInfo">
                    <img src={user_1} alt="" />
                    <div>
                      <h3>Shah zeb</h3>
                      <span>Edusity,Pakistan</span>
                    </div>
                   </div>
                 <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Perferendis 
                    nesciunt animi, temporibus accusantium similique aperiam ratione totam 
                    recusandae rem iure nemo maxime delectus
                     .</p>
              </div>
            </li>

             <li>
              <div className="slide">
                   <div className="userInfo">
                    <img src={user_2} alt="" />
                    <div>
                      <h3>Hussain Ali</h3>
                      <span>Edustiy,USA</span>
                    </div>
                   </div>
                   <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Perferendis 
                    nesciunt animi, temporibus accusantium similique aperiam ratione totam 
                    recusandae rem iure nemo maxime delectus
                     .</p>
              </div>
            </li>

             <li>
              <div className="slide">
                   <div className="userInfo">
                    <img src={user_1} alt="" />
                    <div>
                      <h3>Ubaid Shah</h3>
                      <span>Edustiy,Germany</span>
                    </div>
                   </div>
                   <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Perferendis 
                    nesciunt animi, temporibus accusantium similique aperiam ratione totam 
                    recusandae rem iure nemo maxime delectus
                     .</p>
              </div>
            </li>

             <li>
              <div className="slide">
                   <div className="userInfo">
                    <img src={user_2} alt="" />
                    <div>
                      <h3>Usman Ali</h3>
                      <span> Web desginer</span>
                    </div>
                   </div>
                 <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Perferendis 
                    nesciunt animi, temporibus accusantium similique aperiam ratione totam 
                    recusandae rem iure nemo maxime delectus
                     .</p>
              </div>
            </li>
          </ul>
        </div>

      
    </div>
   
    
  )
}


export default Testi

import React from 'react'
import './Contact.css'
import { CgMail } from "react-icons/cg";
import { FaPhoneFlip } from "react-icons/fa6";
import { FaMapMarkerAlt } from "react-icons/fa";
const Contact = () => {

    const [result, setResult] = React.useState("");

  const onSubmit = async (event) => {
    event.preventDefault();
    setResult("Sending....");
    const formData = new FormData(event.target);

    formData.append("access_key", "0a62f855-d360-4c35-ac09-091b611e0369");

    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      body: formData
    });

    const data = await response.json();

    if (data.success) {
      setResult("Form Submitted Successfully");
      event.target.reset();
    } else {
      console.log("Error", data);
      setResult(data.message);
    }
  };


  return (
    <div className='contact' name='contact'>
      <div className="contact-col">
        <h3>Send a Message</h3>
        <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. 
          Repudiandae quod, numquam architebpraesentium enim impedit
           inventore a? Impedit, nostrum id!</p>
           <ul>
            <li> <CgMail className='gamil-icon' />Jundkhan43@gamil.com </li>
            <li><FaPhoneFlip className='phone-icon'/>0319-9171040</li>
            <li> <FaMapMarkerAlt className='map-icon' />Peshawar Danish Abad</li>
           </ul>
      </div>
      <div className="contact-col">
        <form onSubmit={onSubmit}>
          <label name="name">Your Name</label>
          <input type="text" name='name' placeholder='Enter Your Name' required />
          <label name='number'>Phone Number</label>
          <input type="text" name='number' placeholder='Enter Your Phone Number' />
          <label name='message'>Your Message</label>
          <textarea name="message" id="message" rows={6} placeholder='Enter Your Message'></textarea>
          <button type='submit' className='btn dark-btn'>Submit</button>
        </form>
        <span>{result}</span>
      </div>
      
    </div>
  )
}

export default Contact

import React from 'react'
import Navbar from './Component/Navbar/Navbar.jsx'
import Hero from './Component/Hero/Hero.jsx'
import Program from './Component/Programs/Program.jsx'
import Title from './Component/Tittle/Title.jsx'
import About from './Component/About/About.jsx'
import Campus from './Component/Campus/Campus.jsx'
import Testi from './Component/Testamonials/Testi.jsx'
import Contact from './Component/Contact/Contact.jsx'
import Footer from './Component/Footer/Footer.jsx'


const App = () => {
  return (
    <>

     <Navbar/>
     <Hero/>
     <div className="Container">
      <Title subtitle="Our Program" title="What We Offer"/> 
        <Program/>
        <About/>
         <Title subtitle="Gallery" title="Campus Photo"/>
         <Campus/>
          <Title subtitle="Testimonails" title="What Student says"/>
          <Testi/>
          <Title subtitle="Contant Us" title="Go in Touch"/>
          <Contact/>
          <Footer/>

     </div>
     
    </>
   
    
  )
}

export default App

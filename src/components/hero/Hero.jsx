import React from 'react'
import './Hero.css'
const Hero = () => {
  return (
    <div className='heroContainer'>
        <div className="heroCard">
            <h1>Discover and Find Your Own Fashion!</h1>
            <div className="paragraph">
            <p>Explore our curated collection of stylish clothing and accessories tailored to your unique taste.</p>
            </div>
            <div className="btn-dark">
                EXPLORE NOW
        </div>
            </div>
            <img src="src\assets\Mask group (1).png" alt="" className='girl' />
    </div>
  )
}

export default Hero
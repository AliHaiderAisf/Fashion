import React from 'react'
import './Designer.css'
const Designer = () => {
  return (
    <div className='designContainer'>
        <div className="head">
        <h1 className="bigtxt">Designer Clothes For You</h1>
      </div>
      <p className="smalltxt">
      Immerse yourself in the world of luxury fashion with our meticulously crafted designer clothes!
      </p>
      
      <div className="imgcontainer">
              <div className="card3">
                <div className="pic3"style={{background:'#93B9A2'}}>
                <img
                    src="src\assets\d1.png"
                    alt=""
                    srcset=""
                    style={{backgroundColor:'#D3E2D7',width:'400px'}}/>
                </div>
                <div className="txtcontaine3">
                  <div className="txt1">Accessories</div>
                  <div className="pricecontainer">
                    <p className='p1'>Complete your ensemble with designer accessories such as handbags, scarves, belts, and hats.</p>
                    
                  </div>
                </div>
              </div>
              
              <div className="card3">
                <div className="pic3"style={{background:'#A9D4BA'}}>
                <img
                    src="src\assets\d2.png"
                    alt=""
                    srcset=""
                style={{width:'400px'}}/>
                </div>
                <div className="txtcontainer3">
                  <div className="txt1">Dresses</div>
                  <div className="pricecontainer">
                    <p className='p1'>Explore a stunning range of designer dresses, including evening gowns and chic day dresses.</p>
                    
                  </div>
                </div>
              </div>
        
      
              <div className="card1 card3">
                <div className="pic3" style={{background:'#D9D9D9'}}>
                <img
                    src="src\assets\d3.png"
                    alt=""
                    srcset=""
                    style={{width:'400px'}}/>
                </div>
                <div className="txtcontainer3">
                  <div className="txt1">Outerwear</div>
                  <div className="pricecontainer3">
                    <p className='p1'>Browse luxurious designer coats, jackets, and blazers to stay stylishly warm during colder seasons.</p>
                    
                  </div>
                </div>
              </div>
      
              
            </div>



    </div>
  )
}

export default Designer
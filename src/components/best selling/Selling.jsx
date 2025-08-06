import React from "react";
import "./Selling.css";
import { IoMdStar } from "react-icons/io";
import { MdArrowRightAlt } from "react-icons/md";
const Selling = () => {
  return (
    <div className="sellingContainer">
      <div className="head">
        <h1 className="bigtxt">Best Selling</h1>
      </div>
      <p className="smalltxt">
        Get in on the trend with our curated selection of best-selling styles.
      </p>
      <div className="imgcontainer">
        <div className="card1 card">
          <div className="pic"style={{background:'#93B9A2'}}>
          <img
              src="src\assets\pexels-dima-valkov-6211621 1.png"
              alt=""
              srcset=""
          />
          </div>
          <div className="txtcontainer">
            <div className="txt1">Regular Fit Long Sleeve Top</div>
            <div className="pricecontainer">
              <div className="price">$38.99</div>
              <div className="rating">
                5.0 <IoMdStar className="star"/>
              </div>
            </div>
          </div>
        </div>
        
        <div className="card1 card">
          <div className="pic"style={{background:'#A9D4BA'}}>
          <img
              src="src\assets\pexels-dima-valkov-6211616 (1) 2.png"
              alt=""
              srcset=""
          />
          </div>
          <div className="txtcontainer">
            <div className="txt1">Regular Fit Long Sleeve Top</div>
            <div className="pricecontainer">
              <div className="price">$38.99</div>
              <div className="rating">
                5.0 <IoMdStar className="star"/>
              </div>
            </div>
          </div>
        </div>
  

        <div className="card1 card">
          <div className="pic" style={{background:'#D9D9D9'}}>
          <img
              src="src\assets\pexels-dima-valkov-6503007 3.png"
              alt=""
              srcset=""
          />
          </div>
          <div className="txtcontainer">
            <div className="txt1">Regular Fit Long Sleeve Top</div>
            <div className="pricecontainer">
              <div className="price">$38.99</div>
              <div className="rating">
                5.0 <IoMdStar className="star"/>
              </div>
            </div>
          </div>
        </div>

        
      </div>
      
        <div className="centerbtn">
      <button className="btn">See all<MdArrowRightAlt/></button>
      </div>

    </div>
  );
};

export default Selling;

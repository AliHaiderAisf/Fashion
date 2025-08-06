import React from "react";
import "./Footer.css";
import { FaSquareFacebook } from "react-icons/fa6";
import { FaTwitter } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa6";


const Footer = () => {
  return (
    <div className="footerContainer">
      <div className="container2">
        <div className="content1">
          <div className="Foot-logo">
            <img src="src\assets\Rivo (1).png" alt=""className="logo-1" />
          </div>
          <p className="Foot-p">Social Media</p>
          <div className="social-icons">
            <FaSquareFacebook className="size-logo" />
            <FaTwitter className="size-logo" />
            <FaInstagram className="size-logo" />
          </div>
           </div>
           
          <div className="content2">
            <div className="head-1"><h3 className="shop">SHOP</h3></div>
            <div className="shop-content">
                <h4>Products</h4>
                <h4>Overview</h4>
                <h4>Pricing</h4>
                <h4>Releases</h4>
            </div>
          </div>
          <div className="content2">
            <div className="head-1"><h3 className="shop">COMPANY</h3></div>
            <div className="shop-content">
                <h4>About us</h4>
                <h4>Contact</h4>
                <h4>News</h4>
                <h4>Support</h4>
            </div>
          </div>

          <div className="content2 content3">
          <div className="head-1"><h3 className="shop">STAY UP TO DATE</h3></div>
          <div className="in">
            <input className="txt-in" type="Email" required placeholder="Enter your email" />
            <button className="sub" type="submit">SUBMIT</button>
          </div>
          </div>

          </div>

          <div className="container3">
          <div className="inside">
          <p className="line">________________________________________________________________________________</p>
          
          <div className="terms">
          <h3>Terms</h3>
          <h3>Privacy</h3>
          <h3>Cookies</h3>
          </div>
          </div>
          </div>
    </div>
  );
};

export default Footer;

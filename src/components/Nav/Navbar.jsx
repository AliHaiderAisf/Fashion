import React, { useEffect, useState } from "react";
import "./Navbar.css";
import { GiHamburgerMenu } from "react-icons/gi";
import { FaToggleOn, FaToggleOff } from "react-icons/fa";

const Navbar = ({ darkMode, toggleDarkMode }) => {
  const [bgColor, setBgColor] = useState("transparent");
  const handleScroll = () => {
    if (window.scrollY > 30) {
      setBgColor("#4CAF50");
    } else {
      setBgColor("transparent");
    }
  };
  useEffect(() => {
    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);
  return (
    <nav className="navbar" style={{ backgroundColor: bgColor }}>
      <img src="src\assets\Rivo.png" alt="" className="logo" />
      <ul>
        <li className="border">HOME</li>
        <li className="border">SHOP</li>
        <li className="border">FEATURES</li>
        <li className="border">CONTACT</li>
      </ul>
      <img src="src\assets\Group 1.png" alt="" className="cartLogo" />
      <button className="btn">LOGIN</button>
      <GiHamburgerMenu className="menu" />
      <button
        onClick={toggleDarkMode}
        style={{ border: "none", background: "transparent", cursor: "pointer" }}
      >
        {" "}
        {darkMode ? <FaToggleOn size={30} /> : <FaToggleOff size={30} />}{" "}
      </button>
    </nav>
  );
};

export default Navbar;

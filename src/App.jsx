import React, { useEffect, useState } from "react";
import Navbar from "./components/Nav/Navbar";
import Hero from "./components/hero/Hero";
import Selling from "./components/best selling/Selling";
import Products from "./components/products/Products";
import './App.css'
import Designer from "./components/designer/Designer";
import Review from "./components/review/Review";
import Footer from "./components/footer/Footer";
const App = () => {
  const [darkMode, setDarkMode] = useState(false);
  useEffect(() => {
    if (darkMode) {
      document.body.classList.add("dark-mode");
    } else {
      document.body.classList.remove("dark-mode");
    }
  }, [darkMode]);
  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
  };
  return (
    <div className="app">
      {" "}
      <Navbar darkMode={darkMode} toggleDarkMode={toggleDarkMode} />
      <Hero />
      <Selling />
      <Products />
      <Designer/>
      <Review/>
      <Footer/>
      {}
    </div>
  );
};

export default App;

import React, { useEffect, useState } from "react";
import "./Products.css";
import { IoMdStar } from "react-icons/io";
const Products = () => {
  const [timeLeft, setTimeLeft] = useState({
    days: 6,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });
  useEffect(() => {
    const targetDate = new Date();
    targetDate.setDate(targetDate.getDate() + 6);
    const updateTimer = () => {
      const now = new Date();
      const difference = targetDate - now;
      if (difference <= 0) {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
      } else {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((difference / 1000 / 60) % 60),
          seconds: Math.floor((difference / 1000) % 60),
        });
      }
    };
    const timerId = setInterval(updateTimer, 1000);
    return () => clearInterval(timerId);
  }, []);
  return (
    <>
      <div className="productsContainer">
        <div className="head" style={{marginTop:'140px'}}>
          <h1 className="bigtxt">Our Products</h1>
        </div>
        <div className="list">
          <ul className="l">
            <li className="l1">SALE</li>
            <li className="l1">HOT</li>
            <li className="l1">NEW ARRIVALS</li>
            <li className="l1">ACCESSORIES</li>
          </ul>
        </div>

        <div className="productContainer2">
          <div className="card2">
            <div className="pic2" style={{ background: "#D9D9D9" }}>
              <img
                src="src\assets\11.png"
                alt=""
                srcset=""
                style={{ width: "240px" }}
              />
            </div>
            <div className="txtcontainer">
              <div className="txt2">Regular Fit Long Sleeve Top</div>
              <div className="pricecontainer2">
                <div className="price2">$38.99</div>
                <div className="rating2">
                  5.0 <IoMdStar className="star2" />
                </div>
              </div>
            </div>
          </div>

          <div className="card2">
            <div className="pic2" style={{ background: "#A9D4BA" }}>
              <img
                src="src\assets\12.png"
                alt=""
                srcset=""
                style={{ width: "240px" }}
              />
            </div>
            <div className="txtcontainer">
              <div className="txt2">Regular Fit Long Sleeve Top</div>
              <div className="pricecontainer2">
                <div className="price2">$38.99</div>
                <div className="rating2">
                  5.0 <IoMdStar className="star2" />
                </div>
              </div>
            </div>
          </div>

          <div className="card2">
            <div className="pic2" style={{ background: "#EAEBF0" }}>
              <img
                src="src\assets\13.png"
                alt=""
                srcset=""
                style={{ height: "282px", width: "240px" }}
              />
            </div>
            <div className="txtcontainer">
              <div className="txt2">Regular Fit Long Sleeve Top</div>
              <div className="pricecontainer2">
                <div className="price2">$38.99</div>
                <div className="rating2">
                  5.0 <IoMdStar className="star2" />
                </div>
              </div>
            </div>
          </div>

          <div className="card2">
            <div className="pic2" style={{ background: "#DDECE2" }}>
              <img src="src\assets\14.png" alt="" srcset="" />
            </div>
            <div className="txtcontainer">
              <div className="txt2">Regular Fit Long Sleeve Top</div>
              <div className="pricecontainer2">
                <div className="price2">$38.99</div>
                <div className="rating2">
                  5.0 <IoMdStar className="star2" />
                </div>
              </div>
            </div>
          </div>

          <div className="card2">
            <div className="pic2">
              <img
                src="src\assets\15.png"
                alt=""
                srcset=""
                style={{ width: "240px" }}
              />
            </div>
            <div className="txtcontainer">
              <div className="txt2">Regular Fit Long Sleeve Top</div>
              <div className="pricecontainer2">
                <div className="price2">$38.99</div>
                <div className="rating2">
                  5.0 <IoMdStar className="star2" />
                </div>
              </div>
            </div>
          </div>

          <div className="card2">
            <div className="pic2">
              <img
                src="src\assets\16.png"
                alt=""
                srcset=""
                style={{ width: "240px" }}
              />
            </div>
            <div className="txtcontainer">
              <div className="txt2">Regular Fit Long Sleeve Top</div>
              <div className="pricecontainer2">
                <div className="price2">$38.99</div>
                <div className="rating2">
                  5.0 <IoMdStar className="star2" />
                </div>
              </div>
            </div>
          </div>

          <div className="card2">
            <div className="pic2">
              <img
                src="src\assets\17.png"
                alt=""
                srcset=""
                style={{ width: "240px" }}
              />
            </div>
            <div className="txtcontainer">
              <div className="txt2">Regular Fit Long Sleeve Top</div>
              <div className="pricecontainer2">
                <div className="price2">$38.99</div>
                <div className="rating2">
                  5.0 <IoMdStar className="star2" />
                </div>
              </div>
            </div>
          </div>

          <div className="card2">
            <div className="pic2">
              <img
                src="src\assets\18.png"
                alt=""
                srcset=""
                style={{ width: "240px" }}
              />
            </div>
            <div className="txtcontainer">
              <div className="txt2">Regular Fit Long Sleeve Top</div>
              <div className="pricecontainer2">
                <div className="price2">$38.99</div>
                <div className="rating2">
                  5.0 <IoMdStar className="star2" />
                </div>
              </div>
            </div>
          </div>

          <div className="offerContainer">
            <div className="left">
              <img
                src="src\assets\21.png"
                alt=""
                style={{ display: "flex", height: "450px", marginTop: "39px" }}
              />
            </div>
            <div className="right">
              <h2 style={{paddingTop:'20px',fontSize:'40px',color:'#224F34'}}>Exclusive offer</h2>
              <p style={{color:'#224F34',fontSize:'20px',width:'400px'}}>
                Unlock the ultimate style upgrade with our exclusive offer Enjoy
                savings of up to 40% off on our latest New Arrivals
              </p>

              <div style={{ textAlign: "start" ,paddingTop:'20px'}}>
                {" "}
                {/* <h1>Countdown Timer</h1>{" "} */}
                <div>
                  {" "}
                  <div className="blocks" style={{ display: "inline-block", margin: "0 10px"}}>
                    {" "}
                    <h2 style={{display:'flex',justifyContent:'center',fontSize:'35px' ,height:'50px',alignItems:'center'}}>{timeLeft.days}</h2> <p style={{fontSize:'15px',height:' 6px'}}>Days</p>{" "}
                  </div>{" "}
                  <div className="blocks" style={{ display: "inline-block", margin: "0 10px" }}>
                    {" "}
                    <h2 style={{display:'flex',justifyContent:'center',fontSize:'35px' ,height:'50px',alignItems:'center'}}>{timeLeft.hours}</h2> <p style={{fontSize:'15px',height:' 6px'}}>Hours</p>{" "}
                  </div>{" "}
                  <div className="blocks" style={{ display: "inline-block", margin: "0 10px" }}>
                    {" "}
                    <h2 style={{display:'flex',justifyContent:'center',fontSize:'35px' ,height:'50px',alignItems:'center'}}>{timeLeft.minutes}</h2> <p style={{fontSize:'15px',height:' 6px'}}>Min</p>{" "}
                  </div>{" "}
                  <div className="blocks" style={{ display: "inline-block", margin: "0 10px" }}>
                    {" "}
                    <h2 style={{display:'flex',justifyContent:'center',fontSize:'35px' ,height:'50px',alignItems:'center'}}>{timeLeft.seconds}</h2> <p style={{fontSize:'15px',height:' 6px'}}>Sec</p>{" "}
                  </div>{" "}
                </div>{" "}
              </div>
              <button className="btn-dark">
                Buy now
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Products;

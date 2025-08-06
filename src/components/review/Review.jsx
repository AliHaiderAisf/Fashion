import React from "react";
import "./Review.css";
import { RiDoubleQuotesL } from "react-icons/ri";
import { BiChevronLeft } from "react-icons/bi";
import { BiChevronRight } from "react-icons/bi";
const Review = () => {
  return (
    <div className="reviewContainer">
      <div className="head">
        <h1 className="bigtxt">Feedback Corner</h1>
      </div>
      <div className="Container2">
        <div className="div1 review">
            <div className="Quotelogodiv"><RiDoubleQuotesL className="Quote"/>
            </div>
          <div className="h3txt">Emily Wilson</div>
          <div className="ptxt ">
            The customer experience was exceptional from start to finish. The
            website is user-friendly, the checkout process was smooth, and the
            clothes I ordered fit perfectly. I'm beyond satisfied!
          </div>
        </div>
        <div className="div2 review bgmid">
        <div className="Quotelogodiv"><RiDoubleQuotesL className="Quote"/>
            </div>
          <div className="h3txt">Sarah Thompson</div>
          <div className="ptxt txtmid">
          I absolutely love the quality and style of the clothing I purchased from this website. customer service was outstanding, and I received my order quickly. Highly recommended!
          </div>
        </div>
        <div className="div3 review">
        <div className="Quotelogodiv"><RiDoubleQuotesL className="Quote"/>
            </div>
          <div className="h3txt">Olivia Martinez</div>
          <div className="ptxt">
          I had a great experience shopping on this website. The clothes I bought are fashionable and comfortable. Highly satisfied!
          </div>
        </div>
        
      </div>

      <div className="arrow">
      <BiChevronLeft className="arrow1"/>
      <BiChevronRight className="arrow1"/>
        </div>
    </div>
  );
};

export default Review;

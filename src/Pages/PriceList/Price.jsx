import React from "react";
import "../PriceList/Price.css";

const Price = () => {
  return (
    <div className="Price-whole">
      <div className="Price-whole1">
        <h1 className="Price-h1">Price List</h1>
        <p className="Price-p">Starting at just 25$</p>
        <ul className="Price-ul">
          <li className="Price-whole-li">
            Haircut
            <span className="Price-span1"></span> <strong>$25.00</strong>
          </li>
          <li className="Price-whole-li">
            Beard Trim
            <span className="Price-span1"></span> <strong>$36.00</strong>
          </li>
          <li className="Price-whole-li">
            Razor Cut
            <span className="Price-span1"></span> <strong>$25.00</strong>
          </li>
          <li className="Price-whole-li">
            Shaves
            <span className="Price-span1"></span> <strong>$35.00</strong>
          </li>
          <li className="Price-whole-li">
            Styling / Color
            <span className="Price-span1"></span> <strong>$38.00</strong>
          </li>
          <li className="Price-whole-li">
            Straight / Curls
            <span className="Price-span1"></span> <strong>$38.00</strong>
          </li>
        </ul>
        <h1 className="Price-bottom">
          “The smile on a customer's face is the greatest reward for our
          efforts.”
        </h1>
      </div>
      <div className="Price-whole2">
        <div className="Price-bg-img"></div>
      </div>
    </div>
  );
};
export default Price;

import React from "react";
import "../Cards_Data/Cards_Data.css";
import cutting1 from "../../assets/cutting1.jpg";

const CardsData = (props) => {
  return (
    <div className="Cardsdata-whole">
      <div className="Cardsdata">
        <div className="Cardsdata-bg-under">
          <img className="Cardsdata-img" src={props.image} alt="" />
          <div className="Cardsdata-tp">
            <div className="Cardsdata-title">{props.title}</div>
            <div className="Cardsdata-price">{props.price}</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CardsData;

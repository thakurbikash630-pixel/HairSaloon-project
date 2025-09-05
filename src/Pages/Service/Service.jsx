import React from "react";
import "../Service/Service.css";
import CardsData from "../../component/Cards_Data/Cards_Data";
import { cardsData } from "../../Api/Card_data";

const Service = () => {
  return (
    <div className="Service-whole">
      <div className="Service">
        <h1 className="Cardsdata-h1">Services</h1>
        {cardsData.map((curElem, index) => {
          return (
            <CardsData
              key={index}
              title={curElem.title}
              image={curElem.image}
              price={curElem.price}
            />
          );
        })}
      </div>
    </div>
  );
};

export default Service;

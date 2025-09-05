import React from "react";
import "../OurStory/Story.css";
import barber1 from "../../assets/barber1.jpg";
import barber2 from "../../assets/barber2.jpg";
import { FaFacebook } from "react-icons/fa";
import { IoLogoInstagram } from "react-icons/io5";
import { FaWhatsapp } from "react-icons/fa";
import Service from "../Service/Service";

const Story = () => {
  return (
    <div className="whole-2">
      <div className="bg-img-2">
        <div className="Story">
          <div className="Story-1st">
            <div className="Story-heading">
              <h1 className="Story-h1">Best Hairdressers</h1>
              <p className="Story-p">
                Gentleman Barber Shop Where bold meets refinement: push the
                style envelope with precision fades, contemporary cuts, and a
                cutting-edge vibe. Ditch the clichés—this is grooming for the
                modern rebel.
              </p>
              <hr className="line"></hr>
            </div>

            <div className="Story-heading-2">
              <h2 className="Story-h2">Meet Barbers</h2>

              <div className="bg-images">
                <div className="s-bg1">
                  <img src={barber1} alt="" className="story-img-1st"></img>
                  <div className="img-description1">
                    <p className="name">Alex</p>
                    <ul className="img-icons">
                      <li className="fb1">
                        <FaFacebook />
                      </li>
                      <li className="ig1">
                        <IoLogoInstagram />
                      </li>
                      <li className="whatsapp1">
                        <FaWhatsapp />
                      </li>
                    </ul>
                  </div>
                </div>
                <div className="s-bg2">
                  <img src={barber2} alt="" className="story-img-2nd"></img>
                  <div className="img-description2">
                    <p className="name2">Arthur</p>
                    <ul className="img-icons2">
                      <li className="fb2">
                        <FaFacebook />
                      </li>
                      <li className="ig2">
                        <IoLogoInstagram />
                      </li>
                      <li className="whatsapp2">
                        <FaWhatsapp />
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
              <div className="Story-2nd">
                <h1 className="Story-heading-last">Get 32% Discount </h1>
                <p className="Story-2nd-p">on every second week of the month</p>
                <button className="Story-2nd-btn">Promo Code: BarBerMo</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Story;

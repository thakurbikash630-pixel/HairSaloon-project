import React from "react";
import "../Navbar/Navbar.css";
import title from "../../assets/title.png";
import bg_haircut from "../../assets/bg_haircut.jpg";
import Story from "../../Pages/OurStory/Story";
import Service from "../../Pages/Service/Service";
import Book from "../../component/BookSeat/Book";
import Price from "../../Pages/PriceList/Price";
import Contact from "../../Pages/Contact/Contact";

const Navbar = () => {
  return (
    <div className="whole">
      <div className="NavbarUnder"></div>
      <div className="Navbar-col">
        <div className="navbar-title">
          <img className="navbar-img" src={title} alt="" />
        </div>
        <div className="navbar-pg">
          <ul className="ull">
            <li className="home">HOME</li>
            <li className="Story">OUR STORY</li>
            <li className="service">SERVICES</li>
            <li className="price">PRICE LIST</li>
            <li className="contact1">CONTACT</li>
          </ul>
        </div>
      </div>

      <div className="content">
        <div className="bg-haircut">
          <div className="Backg-color"></div>
          <div className="Home-corner">
            <div className="corner-img"></div>
            <div className="corner-2">
              <h1 className="corner-h1">Hurry Up! Get good haircut</h1>
              <button className="corner-btn">Book a seat</button>
            </div>
          </div>
          <div className="Barber-shop">
            <div className="barber">
              <h1 className="barber-heading">Barber Shop</h1>
              <p className="barber-p">
                Get the most professional haircut for you
              </p>
              <div className="barber-btns">
                <button className="btn-abt">About Us</button>
                <button className="btn-what">What we do</button>
              </div>
            </div>
          </div>
        </div>
        <Story />
        <Service />
        <Book />
        <Price />
        <Contact />
      </div>
    </div>
  );
};

export default Navbar;

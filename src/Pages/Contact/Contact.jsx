import React from "react";
import "../Contact/Contact.css";
import { FaFacebook } from "react-icons/fa";
import { FaTwitter } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";
import { FaYoutube } from "react-icons/fa";
import { FaWhatsapp } from "react-icons/fa";
import { BsShop } from "react-icons/bs";

const Contact = () => {
  return (
    <div className="contact-whole">
      <div className="contact">
        <div className="contact-info">
          <h1 className="contact-h1">Contact Information</h1>
          <p className="contact-p1">(+49) 120-240-3600</p>
          <p className="contact-p2">theGentlemenshub12@gmail.com</p>
          <div className="contact-info-icons">
            <FaFacebook className="icn1" />
            <FaTwitter className="icn2" />
            <FaInstagram className="icn3" />
            <FaYoutube className="icn4" />
            <FaWhatsapp className="icn5" />
          </div>
        </div>
        <div className="contact-bg">
          <div className="contact-bg-img">
            <div className="contact-time">
              <BsShop className="contact-icn-shop" />
              <h2 className="contact-h2a">OPENS DAILY</h2>
              <h2 className="contact-h2b">10:00 AM to 8:00 PM</h2>
            </div>
          </div>
        </div>
      </div>
      <div className="maps">
        <iframe
          className="iframe"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2427.1393085657423!2d13.399429377048884!3d52.53091363542102!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47a85180d9075183%3A0xbba8c62c3dc41a7d!2sBarbabella%20Barbershop!5e0!3m2!1sen!2snp!4v1757000942865!5m2!1sen!2snp"
          style={{ border: 0, width: 600, height: 450 }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title="Barbabella Barbershop Location"
        ></iframe>
      </div>
      <div className="contact-footer">
        <h1 className="contact-footerh1">Our Branches</h1>
        <div className="contact-footer-list">
          <ul className="ft-ul">
            <li className="ft-ulH"> Grünberger</li>
            <li className="ft-ul1">
              Grünberger Str. 31, 10245 Berlin, Germany
            </li>
          </ul>
          <ul className="ft-ul">
            <li className="ft-ulH"> Behrenstraße</li>
            <li className="ft-ul1">Behrenstraße 27, 10117 Berlin, Germany</li>
          </ul>
          <ul className="ft-ul">
            <li className="ft-ulH"> Weinbergsweg</li>
            <li className="ft-ul1">Weinbergsweg 23, 10119 Berlin, Germany</li>
          </ul>
        </div>
        <p className="last-p">Copyright © 2036 Barber Shop - Design:</p>
      </div>
    </div>
  );
};

export default Contact;

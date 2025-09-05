import React from "react";
import "../BookSeat/Book.css";

const Book = () => {
  return (
    <div className="book-under">
      <div className="book-img"></div>
      <div className="book-form-whole">
        <div className="book-top">
          <h1 className="book-h1">Book a Seat</h1>
          <p className="book-p">
            Please fill out the form and we get back to you
          </p>
        </div>
        <div className="book-input">
          <input
            className="book-input1"
            type="text"
            placeholder="Full Name"
            required
          />

          <input
            className="book-input1"
            placeholder="Contact Number"
            type="tel"
            id="phone"
            name="phone"
            pattern="(\+977)?[7-9][0-9]{9}"
            title="Enter a 10-digit mobile number, optionally starting with +977"
            required
          />

          <input
            className="book-input1"
            type="time"
            value="18:30"
            placeholder="Full Name"
            required
          />

          <select className="book-input2">
            <option>Bhaktapur</option>
            <option>Bhaktapur</option>
            <option>Kathmandu</option>
            <option>Lalitpur</option>
          </select>
          <input
            className="book-input1"
            type="date"
            placeholder="Full Name"
            required
          />
          <input
            className="book-input1"
            type="Number"
            placeholder="Number of People"
            required
          />

          <textarea
            className="book-textarea"
            placeholder="Comment (optional)"
          ></textarea>
          <button className="book-input-btn">Submit</button>
        </div>
      </div>
    </div>
  );
};

export default Book;

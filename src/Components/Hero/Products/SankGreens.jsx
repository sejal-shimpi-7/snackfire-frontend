import React from "react";
import "./SankGreens.css";

const SankGreens = () => {
  return (
    <div className="greens-container">
      <h2>
        Discover More Greens <span>🥦</span>
      </h2>

      <div className="greens-cards">
        {/* CARD 1 */}
        <div className="green-card">
          <h4>Broccoli Crackers</h4>
          <h3>Broccoli Crackers</h3>
          <p>Vitamin rich vegetable crunch</p>
          <span className="price">₹165</span>
        </div>

        {/* CARD 2 */}
        <div className="green-card">
          <h4>Sacred Tulsi</h4>
          <h3>Tulsi & Lemon</h3>
          <p>A zesty wellness twist</p>
          <span className="price">₹175</span>
        </div>

        {/* CARD 3 */}
        <div className="green-card image-card">
          <img
            src="https://images.unsplash.com/photo-1546069901-ba9599a7e63c"
            alt="salad"
          />
          <h3>Garden Spinach Mix</h3>
          <p>Iron-rich greens medley</p>
          <span className="price">₹155</span>
        </div>
      </div>
    </div>
  );
};

export default SankGreens;
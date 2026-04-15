import React from "react";
import "./Cards.css";

const Card = ({ title, description, image }) => {
  return (
    <div className="card">
      <img src={image} alt="card" className="card-img" />
      <div className="card-content">
        <h3>{title}</h3>
        <p>{description}</p>
      </div>
    </div>
  );
};

export default Card;
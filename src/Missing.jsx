import React from "react";
import { Link } from "react-router-dom";
import "./css/Missing.css"
import Robot404 from "./assets/robot.png"

const Missing = () => {
  return (
    <main className="missing-container">
       <div className="text-content">
        <h1>404</h1>
        <h2>Oops... page not found</h2>
        <Link to="/" className="home-link">← Back to Home</Link>
      </div>
      <div className="img-content">
        <img src={Robot404} alt="404 robot" />
      </div> 
    </main>
  );
};

export default Missing;

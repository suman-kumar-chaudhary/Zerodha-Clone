import React from "react";
import { Link } from "react-router-dom";

function Hero() {
  return (
    <div className="container ">
      <div className="row text-center p-5 ">
        <img
          src="Media/Images/homeHero.png"
          alt="Hero image"
          style={{ width: "70%", margin: "auto" }}
        />
        <h1 className="mt-5 fs-3  ">Invest in everything</h1>
        <p className="fs-5 ">
          Online platform to invest in stocks, derivatives, mutual funds, ETFs,
          bonds, and more.
        </p>
        <Link
          className="btn btn-primary mt-3 pt-auto"
          style={{
            width: "200px",
            height: "50px",
            margin: "auto",
            paddingTop: "10px",
          }}
          to="/Signup"
        >
          {" "}
          Sign up for free
        </Link>
      </div>
    </div>
  );
}
export default Hero;

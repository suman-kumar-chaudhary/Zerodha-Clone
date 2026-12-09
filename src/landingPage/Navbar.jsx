import React from "react";
import { Link } from "react-router-dom";
function Navbar() {
  return (
    <nav className="navbar navbar-expand-md bg-white border-bottom sticky-top py-3">
      <div className="container">
        <Link className="navbar-brand" to="/">
          <img src="./Media/Images/logo.svg" alt="Logo" width={"130px"} />
        </Link>
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNavAltMarkup"
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="navbarNavAltMarkup">
          <div className="navbar-nav ms-auto text-center fw-normal">
            <Link className="nav-link pe-4" to="/signup">
              Signup
            </Link>
            <Link className="nav-link pe-4 " aria-current="page" to="/about">
              About
            </Link>
            <Link className="nav-link pe-4" to="/products">
              Products
            </Link>
            <Link className="nav-link pe-4" to="/pricing">
              Pricing
            </Link>
            <Link className="nav-link pe-4" to="/support">
              Support
            </Link>
            <Link className="nav-link active pe-3" to="">
              <i className="fa-solid fa-bars"></i>
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}
export default Navbar;

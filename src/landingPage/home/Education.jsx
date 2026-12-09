import React from "react";

function Education() {
  return (
    <div className="container mt-5 px-5">
      <div className="row ">
        <div className="col-6 px-5">
          <img src="Media/Images/education.svg" alt="Education_img" />
        </div>
        <div className="col-6 p-5 ">
          <h2 className="text-muted fs-3">Free and open market education</h2>
          <p className="mt-4">
            Varsity, the largest online stock market education book in the world
            covering everything from the basics to advanced trading.
          </p>
          <a
            href="https://zerodha.com/varsity/"
            className="text-decoration-none"
          >
            Versity <i className="fa-solid fa-arrow-right"></i>
          </a>
          <p className="mt-5 me-4">
            TradingQ&A, the most active trading and investment community in
            India for all your market related queries.
          </p>
          <a href="https://tradingqna.com/" className="text-decoration-none">
            TradingQ&A <i className="fa-solid fa-arrow-right"></i>
          </a>
        </div>
      </div>
    </div>
  );
}
export default Education;

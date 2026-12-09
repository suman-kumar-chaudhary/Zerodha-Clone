import React from "react";
function Awards() {
  return (
     <div className="container p-5">
      <div className="row  ">
        <div className="col-6 p-5">
          <img src="Media/Images/largestBroker.svg" alt="Award-Image" />
        </div>
        <div className="col-6 p-5 mt-2">
          <h1 className="fs-2 text-muted">Largest stock broker in India</h1>
          <p className="mt-3">
            2+ million Zerodha clients contribute to over 15% of all reatil
            order valumes in India daily by trading and investing in:
          </p>
          <div className="row p-3">
            <ul className="col-6">
              <li>
                <p>Futures and Options</p>
              </li>
              <li>
                <p>Commodity derivatives</p>
              </li>
              <li>
                <p>Currency derivatives</p>
              </li>
            </ul>
            <ul className="col-6">
              <li>
                <p>Stocks and IPOs</p>
              </li>
              <li>
                <p>Direct mutual funds</p>
              </li>
              <li>
                <p>Bonds and Govt. Securities</p>
              </li>
            </ul>
          </div>
          <img
            src="Media/Images/pressLogos copy.png"
            alt="Press-Image"
            style={{ width: "90%" }}
          />
        </div>
      </div>
    </div>
  );
}
export default Awards;

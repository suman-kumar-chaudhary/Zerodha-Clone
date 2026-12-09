import React from "react";
function Pricing() {
  return (
    <div className="container px-5 mt-5 ">
      <div className="row px-5">
        <div className="col-5 text-muted">
          <h2 className="text-muted fs-3">Unbeatable pricing</h2>
          <p className="mt-3">
            We pioneered the concept of discount broking and price transparency
            in India. Flat fees and no hidden charges.
          </p>
          <a
            href="https://zerodha.com/charges/#tab-equities"
            className="text-decoration-none"
          >
            See pricing <i className="fa-solid fa-arrow-right"></i>
          </a>
        </div>

        <div className="col-7 d-flex justify-content-around  p-4 mt-3">
          <div className="pricing">
            <img src="Media/Images/pricing0.svg" />
            <p className="pricing-p">
              Free account <br /> opening
            </p>
          </div>
          <div className="pricing">
            <img src="Media/Images/pricingEquity.svg" />
            <p className="pricing-p">
              Free equity delivery <br />
              and direct mutual funds
            </p>
          </div>
          <div className="pricing">
            <img src="/Media/Images/intradayTrades.svg" />
            <span>
              <p className="pricing-p">
                Intraday and <br /> F&O
              </p>
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
export default Pricing;

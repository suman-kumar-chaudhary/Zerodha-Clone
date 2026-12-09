import React from "react";

function FounderTeam() {
  return (
    <div className="container ">
      <h3 className="text-center text-muted">People</h3>
      <div className="row mt-4 p-5">
        <div className="col-5 ms-5 text-center">
          <img
            src="/Media/Images/nithinKamath.jpg"
            alt="Founder_img"
            className="rounded-circle text-center"
            style={{ width: "65%" }}
          />
          <h5 className="mt-4">Nithin Kamath</h5>
          <p className="mt-2">Founder, CEO</p>
        </div>
        <div className="col-5 p-4 people">
          <p>
            Nithin bootstrapped and founded Zerodha in 2010 to overcome the
            hurdles he faced during his decade long stint as a trader. Today,
            Zerodha has changed the landscape of the Indian broking industry.
          </p>
          <p>
            He is a member of the SEBI Secondary Market Advisory Committee
            (SMAC) and the Market Data Advisory Committee (MDAC).
          </p>
          <p>Playing basketball is his zen.</p>
          <p>
            Connect on &nbsp;
            <a
              href="https://nithinkamath.me/"
              className="text-decoration-none"
              target="_blank"
            >
              Homepage
            </a>
            &nbsp; / &nbsp;
            <a
              href="https://tradingqna.com/u/nithin/summary"
              className="text-decoration-none"
              target="_blank"
            >
              TradingQnA{" "}
            </a>{" "}
            /{" "}
            <a
              href="https://x.com/Nithin0dha"
              className="text-decoration-none"
              target="_blank"
            >
              {" "}
              Twitter
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}

export default FounderTeam;

function Hero() {
  return (
    <div className="container text-center mt-5 pt-5">
      <h2 className="text-muted">Charges</h2>
      <p className="text-muted fs-4">List of all charges and taxes</p>
      <div className="row m-5 pt-5 ">
        <div className="col-4 p-3 pt-5">
          <img src="/Media/Images/pricingEquity.svg" alt="" style={{ width: "80%" }} />
          <h2 className="text-muted">Free equity delivery</h2>
          <p>
            All equity delivery investments (NSE, BSE), are absolutely free — ₹
            0 brokerage.
          </p>
        </div>
        <div className="col-4 p-3 pt-5">
          <img
            src="/Media/Images/intradayTrades.svg"
            alt=""
            style={{ width: "80%" }}
          />
          <h2 className="text-muted ">Intraday and F&O trades</h2>
          <p>
            Flat ₹ 20 or 0.03% (whichever is lower) per executed order on
            intraday trades across equity, currency, and commodity trades. Flat
            ₹20 on all option trades.
          </p>
        </div>
        <div className="col-4 p-3 pt-5">
          <img src="/Media/Images/pricing0.svg" alt="" style={{ width: "80%" }} />
          <h2 className="text-muted ">Free direct MF</h2>
          <p className="px-5">
            All direct mutual fund investments are absolutely free — ₹ 0
            commissions & DP charges.
          </p>
        </div>{" "}
      </div>
    </div>
  );
}

export default Hero;

import { Link } from "react-router-dom";
function Investment() {
  return (
    <div className="container">
      <h2 className="text-center">
        Investment options with Zerodha demat account
      </h2>
      <div className="row p-5 m-4 ">
        <div className="col-6 d-flex p-5">
          <div className="col-3 ps-5">
            <img src="/Media/Images/stocks-acop.png" />
          </div>
          <div className="col-8 ps-5 ms-5">
            <h3>Stocks</h3>
            <p>
              Invest in all exchange-listed <br />
              securities
            </p>
          </div>
        </div>

        <div className="col-6 d-flex p-5">
          <div className="col-3 ps-5">
           <img src="/Media/Images/mutual_funds.png" />
          </div>
          <div className="col-8 ps-5 ms-5">
            <h3>Mutual funds</h3>
            <p>
              Invest in commission-free direct <br /> mutual funds
            </p>
          </div>
        </div>

        <div className="col-6 d-flex p-5">
          <div className="col-3 ps-5">
            <img src="/Media/Images/ipo.png" />
          </div>
          <div className="col-8 ps-5 ms-5">
            <h3>IPO</h3>
            <p>
              Apply to the latest IPOs instantly <br />
              via UPI
            </p>
          </div>
        </div>

        <div className="col-6 d-flex p-5">
          <div className="col-3 ps-5">
            <img src="Media\Images\Futures_options.png" />
          </div>
          <div className="col-8 ps-5 ms-5">
            <h3>Futures & options</h3>
            <p>
              Hedge and mitigate market risk <br /> through simplified F&O
              trading
            </p>
          </div>
        </div>
      </div>
      <div
        className="row mb-5 pb-5"
        style={{
          width: "300px",
          margin: "auto",
          padding: "12px",
          fontWeight: 500,
          
        }}
      >
        <a href="">
          <button className="btn btn-primary mx-5 p-2 mb-3 p-2">Explore Investment</button>
        </a>
      </div>
    </div>
  );
}
export default Investment;

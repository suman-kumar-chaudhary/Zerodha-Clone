import React from "react";
import { Link } from "react-router-dom";
function Universe() {
  return (
    <div className="container text-center">
      <p className="fs-5 mb-5 pb-5">
        Want to know more about our technology stack? Check out the{" "}
        <a href="https://zerodha.tech/" className="text-decoration-none">
          Zerodha.tech
        </a>{" "}
        blog.
      </p>
      <h2>The Zerodha Universe</h2>
      <h5 className="fs-6 text-muted mt-4">
        Extend your trading and investment experience even further with our
        partner platforms
      </h5>
      <div className="row m-5 p-5">
        <div className="col-4 ">
          <a
            href="https://www.zerodhafundhouse.com/"
            target="_blank"
            className="text-decoration-none"
          >
            <img
              src="/Media/Images/zerodhaFundhouse.png"
              style={{ width: "60%", marginBottom: "10px" }}
            />

            <br />
            <span style={{ color: "gray", fontSize: "13px" }}>
              Our asset management venture <br />
              that is creating simple and transparent index <br />
              funds to help you save for your goals.
            </span>
          </a>
        </div>
        <div className="col-4 mt-2">
          <a
            href="https://sensibull.com/"
            target="_blank"
            className="text-decoration-none"
          >
            <img src="/Media/Images/sensibullLogo.svg" style={{ width: "60%" }} />
            <br />
            <br />
            <span style={{ color: "gray", fontSize: "13px" }}>
              Our asset management venture <br />
              that is creating simple and transparent index <br />
              funds to help you save for your goals.
            </span>
          </a>
        </div>
        <div className="col-4 ">
          <a
            href="https://www.tijorifinance.com/ideas-dashboard/"
            target="_blank"
            className="text-decoration-none"
          >
            <img src="/Media/Images/tijori.svg" style={{ width: "50%" }} />

            <br />
            <span style={{ color: "gray", fontSize: "13px" }}>
              Our asset management venture <br />
              that is creating simple and transparent index <br />
              funds to help you save for your goals.
            </span>
          </a>
        </div>
        <div className="col-4 mt-5 p-2">
          <a
            href="https://www.streak.tech/home"
            target="_blank"
            className="text-decoration-none"
          >
            <img src="/Media/Images/streakLogo.png" style={{ width: "60%" }} />

            <br />
            <span style={{ color: "gray", fontSize: "13px" }}>
              Our asset management venture <br />
              that is creating simple and transparent index <br />
              funds to help you save for your goals.
            </span>
          </a>
        </div>
        <div className="col-4 my-5 p-2">
          <a
            href="https://smallcase.zerodha.com/"
            target="_blank"
            className="text-decoration-none"
          >
            <img src="/Media/Images/smallcaseLogo.png" style={{ width: "60%" }} />
            <br />
            <br />
            <span style={{ color: "gray", fontSize: "13px" }}>
              Our asset management venture <br />
              that is creating simple and transparent index <br />
              funds to help you save for your goals.
            </span>
          </a>
        </div>
        <div className="col-4 mt-4 p-2">
          <a
            href="https://joinditto.in/"
            target="_blank"
            className="text-decoration-none"
          >
            <img src="/Media/Images/dittoLogo.png" style={{ width: "60%" }} />
            <br />
            <br />
            <span style={{ color: "gray", fontSize: "13px" }}>
              Our asset management venture <br />
              that is creating simple and transparent index <br />
              funds to help you save for your goals.
            </span>
          </a>
        </div>
        <Link
          className=" btn btn-primary mt-3"
          to="/signup"
          style={{
            width: "140px",
            margin: "auto",
            padding: "11px",
            fontWeight: 500,
          }}
        >
          Sign Up for free
        </Link>
      </div>
    </div>
  );
}
export default Universe;

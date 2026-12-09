import React from "react";
import { Link } from "react-router-dom";
function OpenAccount() {
  return (
    <div className="container  px-4 ">
      <div className="row text-center p-5 text-muted">
        <h1 className="mt-5 fs-3 fw-bold">Open a Zerodha account</h1>
        <p className="fs-5 mt-2">
          Modern platforms and apps, ₹0 investments, and flat ₹20 intraday and
          F&O trades.
        </p>
        <Link
          className=" btn btn-primary mt-3"
          to="/signup"
          style={{
            width: "14%",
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
export default OpenAccount;

import React from "react";
function Hero() {
  return (
    <>
      <div className="container my-5 p-5 text-center">
        <h1 className="fs-3">Zerodha Products</h1>
        <p className="fs-4">Sleek, modern, and intuitive trading platforms</p>
        <p className="fw-semibold">
          Check out our{" "}
          <a
            href="https://zerodha.com/investments"
            className="text-decoration-none"
          >
            {" "}
            investment offerings →
          </a>
        </p>
      </div>
      <hr style={{ width: "75%", margin: "auto" }} />
    </>
  );
}
export default Hero;

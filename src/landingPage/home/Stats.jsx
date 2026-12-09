import React from "react";
function Stats() {
  return (
    <div className="container  px-5">
      <div className="row  p-5">
        <div className="col-5 text-muted">
          <h2 className="fs-3">Trust with confidence</h2>
          <h3 className="mt-5 fs-4">Customer-first always</h3>
          <p className="lh-lg">
            That's why 1.6+ crore customers trust Zerodha with ~ ₹6 lakh crores
            of equity investments, making us India’s largest broker;
            contributing to 15% of daily retail exchange volumes in India.
          </p>
          <h3 className="mt-5 fs-4">No spam or gimmicks</h3>
          <p className="lh-lg">
            No gimmicks, spam, "gamification", or annoying push notifications.
            High quality apps that you use at your pace, the way you like.&nbsp;
            <a
              href="https://zerodha.com/about/philosophy/"
              className="text-decoration-none"
            >
              Our philosophies.
            </a>
          </p>
          <h3 className="mt-5 fs-4">The Zerodha universe</h3>
          <p className="lh-lg">
            Not just an app, but a whole ecosystem. Our investments in 30+
            fintech startups offer you tailored services specific to your needs.
          </p>

          <h3 className="mt-5 fs-4">Do better with money</h3>
          <p className="lh-lg">
            With initiatives like &nbsp;
            <a
              target="_blank"
              href="https://support.zerodha.com/category/trading-and-markets/alerts-and-nudges/nudges/articles/what-is-nudge"
              className="text-decoration-none"
            >
              Nudge &nbsp;
            </a>
            and &nbsp;
            <a
              target="_blank"
              href="https://support.zerodha.com/category/console/segments/killswitch/articles/what-is-the-kill-switch"
              className="text-decoration-none"
            >
              Kill Switch
            </a>
            , we don't just facilitate transactions, but actively help you do
            better with your money.
          </p>
        </div>

        <div className="col-7">
          <a href="">
            <img src="Media/Images/ecosystem.png" style={{ width: "100%" }} />
          </a>
          <p className="mt-4">
            <a href="" className="text-decoration-none ms-5 p-5">
              Explore our products <i className="fa-solid fa-arrow-right"></i>
            </a>{" "}
            <a
              href="https://kite-demo.zerodha.com/dashboard"
              className="text-decoration-none"
              target="_blank"
            >
              Try Kite demo <i className="fa-solid fa-arrow-right"></i>
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
export default Stats;

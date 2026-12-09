function Brokerage() {
  return (
    <div className="container ">
      <div className="row mx-5 ps-4 pe-5">
        <div className="table-responsive ">
          <table class="table border">
            <thead>
              <tr>
                <th scope="col"></th>
                <th scope="col">Equity delivery</th>
                <th scope="col">Equity intraday</th>
                <th scope="col">F&O - Futures</th>
                <th scope="col">F&O - Options</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th scope="row">Brokrage</th>
                <td>Zero Brokerage</td>
                <td>0.03% or Rs. 20/executed order whichever is lower</td>
                <td>0.03% or Rs. 20/executed order whichever is lower</td>
                <td>Flat Rs. 20 per executed order</td>
              </tr>
              <tr>
                <th scope="row">STT/CTT</th>
                <td>0.1% on buy & sell</td>
                <td>0.025% on the sell side</td>
                <td> 0.02% on the sell side</td>
                <td>
                  <ul>
                    <li>
                      0.125% of the intrinsic value on options that are bought
                      and exercised
                    </li>
                    <li>0.1% on sell side (on premium)</li>
                  </ul>
                </td>
              </tr>
              <tr>
                <th scope="row">
                  Transaction <br />
                  charges
                </th>
                <td>
                  NSE: 0.00297% <br /> BSE: 0.00375%
                </td>
                <td>
                  NSE: 0.00297% <br /> BSE: 0.00375%
                </td>
                <td>
                  NSE: 0.00173% <br /> BSE: 0
                </td>
                <td>
                  NSE: 0.03503% (on premium) <br /> BSE: 0.0325% (on premium)
                </td>
              </tr>
              <tr>
                <th scope="row">GST</th>
                <td>18% on (brokerage + SEBI charges + transaction charges)</td>
                <td>18% on (brokerage + SEBI charges + transaction charges)</td>
                <td>18% on (brokerage + SEBI charges + transaction charges)</td>
                <td>18% on (brokerage + SEBI charges + transaction charges)</td>
              </tr>
              <tr>
                <th scope="row">SEBI charges</th>
                <td>₹10 / crore</td>
                <td>₹10 / crore</td>
                <td>₹10 / crore</td>
                <td>₹10 / crore</td>
              </tr>
              <tr>
                <th scope="row">Stamp charges</th>
                <td>0.015% or ₹1500 / crore on buy side</td>
                <td>0.003% or ₹300 / crore on buy side</td>
                <td>0.002% or ₹200 / crore on buy side</td>
                <td>0.003% or ₹300 / crore on buy side</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="text-center fs-4 mt-5 pt-3">
          <a href="https://zerodha.com/brokerage-calculator#tab-equities" className="text-decoration-none">
            Calculate your costs upfront
          </a>{" "}
          using our brokerage calculator
        </p>
      </div>
    </div>
  );
}

export default Brokerage;


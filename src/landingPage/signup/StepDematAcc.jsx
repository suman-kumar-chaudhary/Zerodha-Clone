function StepDematAcc() {
  return (
    <div
      className="mb-5 p-5 "
      style={{ backgroundColor: "#fafafb", height: "500px" }}
    >
      <h2 className="text-center">Steps to open a demat account with Zerodha</h2>
      <div className="row  pt-2 m-5">
        <div className="col-6 ps-5 ms-5">
          <img src="\Media\Images\steps-acop.svg" alt="" className="ms-5 ps-5"/>
        </div>
        <div className="col-5 text-muted ps-5 mt-5">
          <ol className="ps-5 fs-4 ms-5">
            <li>
              <h5>Enter the requested details</h5>
            </li>
            <li>
              <h5>Complete e-sign & verification</h5>
            </li>
            <li>
              <h5>Start investing!</h5>
            </li>
          </ol>
        </div>
      </div>
    </div>
  );
}
export default StepDematAcc;

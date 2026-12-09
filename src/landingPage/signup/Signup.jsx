function Signup() {
  return (
    <div className="container my-5 ">
      <h2 className=" text-center fs-2 fw-bold text-muted">
        Open a free demat and trading account online
      </h2>
      <h4 className="text-muted  text-center">
        Start investing brokerage free and join a community of 1.6+ crore
        investors and traders
      </h4>
      <div className="row m-5 py-5">
        <div className="col-6 ps-5">
          <img
            src="Media/Images/account_open.svg" style={{width:'100%'}}
          />
        </div>
        <div className="col-6 ps-5">
          <h2 className="fw-bold  pt-3">Signup now</h2>
          <h6 className="text-muted my-3">
            Or track your existing application
          </h6>

          <form action="">
            <input
              type="number"
              name=""
              id=""
              placeholder="Enter your mobile number"
              style={{width:"450px",height:"60px"}}
              className="fs-3 ps-2"
            />
            <br />
            <br />
            <button className="btn btn-primary py-2 px-5 fw-bold fs-5">
              Get OTP
            </button>
          </form>
          <br />
          <p>
            By proceeding, you agree to the Zerodha{" "}
            <a href="" className="text-decoration-none">
              terms & privacy policy
            </a>{" "}
          </p>

          <span>
            Looking to open NRI account?{" "}
            <a href="" className="text-decoration-none">
              Click here
            </a>
          </span>
        </div>
      </div>
    </div>
  );
}
export default Signup;

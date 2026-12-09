function Hero() {
  return (
    <div style={{ backgroundColor: "#e1e0e0ff", height: "300px" }}>
      <div className="row m-auto" style={{ width: "76%", paddingTop: "50px" }}>
        <div class="d-flex justify-content-between">
          <div>
            <h1 className="text-muted">Support portal</h1>
          </div>
          <div className="">
            <a
              href="https://kite.zerodha.com/connect/login?api_key=supportportal&sess_id=zahN9DiCk2FAdJzseOh36LLVnWVBJG5F"
              target="_blank"
            >
              <button className="btn btn-primary me-3 py-2">My Tickets</button>
            </a>
          </div>
        </div>
      </div>

      <div className="row m-auto pe-3 mt-5" style={{ width: "76%" }}>
        <form className="d-flex" role="search">
          <div class="search-icon">
            <a href="" style={{ color: "black" }}>
              <i class="fa-solid fa-magnifying-glass"></i>
            </a>
          </div>

          <input
            type="text"
            placeholder="Eg: How do I open my account, How do i activate F&O.."
            className="search-input"
          />
        </form>
      </div>
    </div>
  );
}

export default Hero;
   

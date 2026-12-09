function RightSection({
  imageUrl,
  productName,
  productDescription,
  learnMore,
}) {
  return (
    <div className="container px-5">
      <div className="row p-5">
        <div className="col-5 pt-5" style={{ marginTop: "80px" }}>
          <h1 className=" px-2 fs-3 text-muted">{productName}</h1>
          <p className="fs-6 px-2   lh-lg">{productDescription}</p>
          <div className="my-3 fw-semibold">
            <a href={learnMore} className="ps-2 text-decoration-none">
              Learn more <i className="fa-solid fa-arrow-right"></i>
            </a>
          </div>
        </div>
        <div className="col-7">
          <img src={imageUrl} style={{ width: "100%", height: "500px" }} />
        </div>
      </div>
    </div>
  );
}

export default RightSection;

function LeftSection({
  imageUrl,
  productName,
  productDescription,
  tryDemo,
  learnMore,
  googlePlay,
  appStore,
}) {
  return (
    <div className="container px-5">
      <div className="row p-5">
        <div className="col-6 px-5">
          <img src={imageUrl} style={{ width: "100%" }} />
        </div>

        <div className="col-6 p-5">
          <h1 className=" px-2 fs-3 text-muted">{productName}</h1>
          <p className="fs-6 p-2   lh-lg">{productDescription}</p>
          <div className=" px-2 my-3 fw-semibold">
            <a href={tryDemo} className="text-decoration-none">
              Try demo <i className="fa-solid fa-arrow-right "></i>
            </a>
            <a href={learnMore} className="m- p-4 text-decoration-none">
              Learn more <i className="fa-solid fa-arrow-right"></i>
            </a>
          </div>
          <div className="px-2 mt-4">
            {" "}
            <a href={googlePlay} target="_blank">
              <img
                src="/Media/Images/googlePlayBadge.svg"
                style={{ width: "110px" }}
              />
            </a>
            <a href={appStore} target="_blank" className="p-4">
              <img
                src="/Media/Images/appstoreBadge.svg"
                style={{ width: "98px" }}
              />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

export default LeftSection;

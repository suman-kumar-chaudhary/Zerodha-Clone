import { Link } from "react-router-dom";

function NotFoundPage() {
  return (
    <>
      <div className="container my-5">
        <div className="row text-center">
          <h1 className="mt-5">404 Not Found</h1>
          <p className="mt-2">
            Uh oh, we can’t seem to find the page you’re looking for. Try going
            back to the Home page.
          </p>

          <Link
            className=" btn btn-primary mt-3 mb-5"
            to="/"
            style={{
              width: "12%",
              margin: "auto",
              padding: "11px",
              fontWeight: 500,

            }}
          >
            Go to Homepage
          </Link>
        </div>
      </div>
    </>
  );
}

export default NotFoundPage;

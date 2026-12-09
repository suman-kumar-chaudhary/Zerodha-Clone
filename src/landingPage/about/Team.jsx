import React from "react";
function Team() {
  return (
    <div className="container p-5 ">
      <div className="row Team text-center p-3  ">
        <div className="col-4 ">
          <img src="/Media/Images/Nikhil.jpg" />
          <h5>Nikhil Kamath</h5>
          <p>Co-founder & CFO</p>
          <p>Bio</p>
        </div>
        <div className="col-4">
          <img src="/Media/Images/Kailash.jpg" />
          <h5>Dr. Kailash Nadh</h5>
          <p>CTO</p>
          <p>Bio</p>
        </div>
        <div className="col-4">
          <img src="/Media/Images/Venu.jpg" />
          <h5>Venu Madhav</h5>
          <p>COO</p>
          <p>Bio</p>
        </div>
      </div>
      <div className="row Team text-center p-3  mt-5  ">
        <div className="col-4">
          <img src="/Media/Images/Seema.jpg" />
          <h5>Seema Patil</h5>
          <p>Director</p>
          <p>Bio</p>
        </div>
        <div className="col-4">
          <img src="/Media/Images/karthik.jpg" />
          <h5>Karthik Rangappa</h5>
          <p>Chief of Education</p>
          <p>Bio</p>
        </div>
        <div className="col-4">
          <img src="/Media/Images/Austin.jpg" />
          <h5>Austin Prakesh</h5>
          <p>Director Strategy</p>
          <p>Bio</p>
        </div>
      </div>
    </div>
  );
}
export default Team;

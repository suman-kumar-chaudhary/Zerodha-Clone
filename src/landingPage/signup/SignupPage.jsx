import React from "react";
import Signup from "./Signup";
import Investment from "./Investment";
import StepDematAcc from "./StepDematAcc";
import BenifitDematAcc from "./BenifitDematAcc"
import OpenAccount from "../OpenAccount";

function SignupPage() {
  return (
    <>
      <Signup />
      <Investment />
      <StepDematAcc />
      <BenifitDematAcc/>
      <OpenAccount />
     
    </>
  );
}

export default SignupPage;

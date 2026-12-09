import React from "react";
import Accordion from "@mui/material/Accordion";
import AccordionActions from "@mui/material/AccordionActions";
import AccordionSummary from "@mui/material/AccordionSummary";
import AccordionDetails from "@mui/material/AccordionDetails";
import Typography from "@mui/material/Typography";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
function CreateTicket() {
  return (
    <div className="container mt-5 pt-4">
      <div className="row">
        <div className="col-8">
          <div className="support" style={{ width: "80%", margin: "auto" }}>
            <Accordion>
              <AccordionSummary
                expandIcon={<ExpandMoreIcon />}
                aria-controls="panel3-content"
                id="panel3-header"
              >
                <Typography component="span">
                  <h5>Account Opening</h5>
                </Typography>
              </AccordionSummary>
              <AccordionDetails>
                <ul>
                  <a href="">
                    {" "}
                    <li>Resident individual</li>
                  </a>
                  <a href="">
                    {" "}
                    <li>Minor</li>
                  </a>
                  <a href="">
                    {" "}
                    <li>Non Resident Indian(NRI)</li>
                  </a>
                  <a href="">
                    {" "}
                    <li>Company, Partnership, HUF and LLP</li>
                  </a>
                  <a href="">
                    <li>Glossary</li>
                  </a>
                </ul>
              </AccordionDetails>
              <AccordionActions></AccordionActions>
            </Accordion>
            <br />

            <Accordion>
              <AccordionSummary
                expandIcon={<ExpandMoreIcon />}
                aria-controls="panel3-content"
                id="panel3-header"
              >
                <Typography component="span">
                  <h5>Your Zerodha Account</h5>
                </Typography>
              </AccordionSummary>
              <AccordionDetails>
                <ul>
                  <a href="">
                    {" "}
                    <li>Your Profile</li>
                  </a>
                  <a href="">
                    {" "}
                    <li>Account modification</li>
                  </a>
                  <a href="">
                    {" "}
                    <li>
                      Client Master Report (MNR) and Depository Participant (DP)
                    </li>
                  </a>
                  <a href="">
                    {" "}
                    <li>Nomination</li>
                  </a>
                  <a href="">
                    <li>Transfer and converstion of securities</li>
                  </a>
                </ul>
              </AccordionDetails>
              <AccordionActions></AccordionActions>
            </Accordion>
            <br />

            <Accordion>
              <AccordionSummary
                expandIcon={<ExpandMoreIcon />}
                aria-controls="panel3-content"
                id="panel3-header"
              >
                <Typography component="span">
                  <h5>Kite</h5>
                </Typography>
              </AccordionSummary>
              <AccordionDetails>
                <ul>
                  <a href="">
                    {" "}
                    <li>IPO</li>
                  </a>
                  <a href="">
                    {" "}
                    <li>Trading FAQs</li>
                  </a>
                  <a href="">
                    {" "}
                    <li>Margin Trading Facility (MTF) and Margins</li>
                  </a>
                  <a href="">
                    <li>Charts and orders</li>
                  </a>
                  <a href="">
                    {" "}
                    <li>Alerts and Nudges</li>
                  </a>
                  <a href="">
                    {" "}
                    <li>General</li>
                  </a>
                </ul>
              </AccordionDetails>
              <AccordionActions></AccordionActions>
            </Accordion>
            <br />

            <Accordion>
              <AccordionSummary
                expandIcon={<ExpandMoreIcon />}
                aria-controls="panel3-content"
                id="panel3-header"
              >
                <Typography component="span">
                  <h5>Funds</h5>
                </Typography>
              </AccordionSummary>
              <AccordionDetails>
                <ul>
                  <a href="">
                    <li>Add Money</li>
                  </a>
                  <a href="">
                    <li>Withdraw money</li>
                  </a>
                  <a href="">
                    <li>Add bank accounts</li>
                  </a>
                  <a href="">
                    <li>EMandates</li>
                  </a>
                </ul>
              </AccordionDetails>
              <AccordionActions></AccordionActions>
            </Accordion>
            <br />

            <Accordion>
              <AccordionSummary
                expandIcon={<ExpandMoreIcon />}
                aria-controls="panel3-content"
                id="panel3-header"
              >
                <Typography component="span">
                  <h5>Console</h5>
                </Typography>
              </AccordionSummary>
              <AccordionDetails>
                <ul>
                  <a href="">
                    <li>Portfolio</li>
                  </a>
                  <a href="">
                    <li>Corporate actions</li>
                  </a>
                  <a href="">
                    <li>Funds statement</li>
                  </a>
                  <a href="">
                    <li>Reports</li>
                  </a>
                  <a href="">
                    <li>Profile</li>
                  </a>
                  <a href="">
                    <li>Segment</li>
                  </a>
                </ul>
              </AccordionDetails>
              <AccordionActions></AccordionActions>
            </Accordion>
            <br />

            <Accordion>
              <AccordionSummary
                expandIcon={<ExpandMoreIcon />}
                aria-controls="panel3-content"
                id="panel3-header"
              >
                <Typography component="span">
                  <h5>Coin</h5>
                </Typography>
              </AccordionSummary>
              <AccordionDetails>
                <ul>
                  <a href="">
                    <li>Mutual funds</li>
                  </a>
                  <a href="">
                    <li>National Pension Scheme (NPS)</li>
                  </a>
                  <a href="">
                    <li>Fixed Deposit (FD)</li>
                  </a>
                  <a href="">
                    <li>Features om Coin</li>
                  </a>
                  <a href="">
                    <li>Payments and Orders</li>
                  </a>
                  <a href="">
                    <li>General</li>
                  </a>
                </ul>
              </AccordionDetails>
              <AccordionActions></AccordionActions>
            </Accordion>
          </div>
        </div>
        <div className="col-3">
          <div className="row ">
            <div
              className="container border mb-5 p-3"
              style={{ backgroundColor: "#fff4e6" }}
            >
              <ul>
                <a href="">
                  <li>Surveillance measure on scrips - September 2025</li>
                </a>
                <a href="">
                  <li className="pt-4">
                    Offer for sale (OFS) – September 2025
                  </li>
                </a>
              </ul>
            </div>
          </div>
          <div className="row supportlink">
            <div className="container border bg-light">
              <h4 className="text-muted text-center mt-3">Quick Links</h4>
              <hr />
              <ol>
                <a href="">
                  <li>Track account opening</li>
                </a>
                <a href="">
                  <li>Track segment activation</li>
                </a>
                <a href="">
                  <li>Intraday margins</li>
                </a>
                <a href="">
                  <li>Kite user manual</li>
                </a>
              </ol>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CreateTicket;

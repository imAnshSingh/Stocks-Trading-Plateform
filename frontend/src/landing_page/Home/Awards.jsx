import React from "react";

const Awards = () => {
  return (
    <div className="container mt-5 ">
      <div className="row ">
        <div className="col-6">
          <img src="/images/largestBroker.svg" alt="" />
        </div>
        <div className="col-6">
          <h1 >Largest stock broker in india</h1>
          <p className="mb-2">
            2+ million zerodha client contibute to over 15% of all retail order
            <br />
            volumes in india daily trading and investing in:
          </p>
          <div className="row">
            <div className="col-6 p-5">
              <ul>
                <li>
                  <p>Future and options</p>
                </li>
                <li>
                  <p>Commodity and derivatives</p>
                </li>
                <li>
                  <p>Currency derivative</p>
                </li>
              </ul>
            </div>
            <div className="col-6 p-5">
              <ul>
                <li>
                  <p>Stocks & IPOs</p>
                </li>
                <li>
                  <p>Direct mutual fund</p>
                </li>
                <li>
                  <p>Bonds and Govt securities</p>
                </li>
              </ul>
            </div>
            <img src="/images/pressLogos.png"  style={{width:"90%"}}/>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Awards;

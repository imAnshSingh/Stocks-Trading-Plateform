import React from "react";

const Hero = ({image, heading, paragraph}) => {
  return (
    <div className="container mt-5">
      <div className="row text-center p-5">
        <h1 className="fs-2">Charges</h1>
        <h3 className="fs-5 mt-2 text-muted">List of all charges and taxes</h3>
      </div>
      <div className="row text-center p-3 mb-5 text-muted">
        <div className="col-4">
          <img src="/images/pricing0.svg" style={{width:"60%"}} alt="" />
          <h1 className="fs-3 mb-3">Free equity delivery</h1>
          <p >All equity delivery investments (NSE, BSE), <br /> are absolutely free — ₹ 0 brokerage.</p>
        </div>
        <div className="col-4">
          <img src="/images/intradayTrades.svg" style={{width:"60%"}} alt="" />
          <h1 className="fs-3 mb-3">Intraday and F&O trades</h1>
          <p>Flat ₹ 20 or 0.03% (whichever is lower) per <br /> executed order on intraday trades across <br />equity, currency, and commodity trades. Flat <br />₹20 on all option trades.</p>
        </div>
        <div className="col-4 mb-3">
          <img src="/images/pricingMF.svg" style={{width:"60%"}} alt="" />
          <h1 className="fs-3">Free direct MF</h1>
          <p>All direct mutual fund investments are <br /> absolutely free — ₹ 0 commissions & DP charges.</p>
        </div>
      </div>
      
    </div>
  );
};

export default Hero;

import React from "react";

const Universe = () => {
  return (
    <div className="container">
      <div className="row text-center">
        <h1 className="fs-3">The Zerodha Universe</h1>
        <p className="fs-6 mt-3 mb-5">
          Extend your trading and investment experience even further with our
          partner platforms
        </p>
        <div className="col-4 p-3">
          <img src="/images/smallcaseLogo.png" alt="" />
          <p className="text-small text-muted">Thematic investing platform </p>
        </div>
        <div className="col-4 p-3">
          <img src="/images/streakLogo.png" alt="" style={{width:"40%"}}/>
          <p className="text-small text-muted">Thematic investing platform </p>
        </div>
        <div className="col-4 p-3 ">
          <img src="/images/sensibullLogo.svg" alt="" style={{width:"40%"}}/>
          <p className="text-small text-muted">Thematic investing platform </p>
        </div>
        <div className="col-4 p-3 mt-5">
          <img src="/images/zerodhaFundhouse.png" alt="" style={{width:"50%"}}/>
          <p className="text-small text-muted">Thematic investing platform </p>
        </div>
        <div className="col-4 p-3 mt-5">
          <img src="/images/goldenpiLogo.png" alt="" />
          <p className="text-small text-muted">Thematic investing platform </p>
        </div>
        <div className="col-4 p-3 mt-5">
          <img src="/images/dittoLogo.png" alt="" style={{width:"30%"}}/>
          <p className="text-small text-muted">Thematic investing platform </p>
        </div>
      <button className='btn btn-primary mt-5 p-2 fs-5 mb-5' style={{width:"20%", margin:" 0 auto"}}> Sign up for free</button>
      </div>
    </div>
  );
};

export default Universe;

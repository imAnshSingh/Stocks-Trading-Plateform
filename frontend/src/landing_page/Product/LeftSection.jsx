import React from "react";

const LeftSection = ({
  imageUrl,
  productName,
  productDescription,
  tryDemoUrl,
  tryDemoLabel,
  learnMoreUrl,
  learnMoreLabel,
  googlePlay,
  appStore,
}) => {
  return (
  <div className="container p-5  border-top">
    <div className="row mt-5">
      <div className="col-1 "></div>
      <div className="col-6 p-3">
        <img src={imageUrl} alt="" />
      </div>
      <div className="col-3  mt-5">
         <h1 className="fs-3">{productName}</h1>
         <p>{productDescription}</p>
        <div>
         <a href={tryDemoUrl} >{tryDemoLabel}</a>
         <a href={learnMoreUrl} style={{marginLeft:"50px"}}>{learnMoreLabel}</a>
         </div>
         <div className="mt-3 ">
         <a href={googlePlay}><img src="/images/googlePlayBadge.svg" alt="" /></a>
         <a href={appStore} style={{marginLeft:"20px"}}><img src="/images/appstoreBadge.svg" alt="" /></a>
         </div>
      </div>
      <div className="col-1 "></div>
    </div>
  </div>
)};

export default LeftSection;

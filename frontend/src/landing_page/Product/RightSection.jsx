import React from 'react'

const RightSection = ({
  imageUrl,
  productName,
  productDescription,
  learnMoreUrl,
  learnMoreLabel,
 
}) => {
  return (
     <div className="container p-5  border-top">
    <div className="row ">
      <div className="col-2 "></div>
      
      <div className="col-3 mt-5 " >
         <h1 className="fs-3 p-3  mt-5" >{productName}</h1>
         <p>{productDescription}</p> 
        <div>
         <a href={learnMoreUrl}>{learnMoreLabel} </a>
         </div>
         
      </div>
      <div className="col-6 ">
        <img src={imageUrl} alt="" />
      </div>
      
    </div>
  </div>
  )
}

export default RightSection
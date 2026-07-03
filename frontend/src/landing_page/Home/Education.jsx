import React from 'react'

const Education = () => {
  return (
    <div className="container mt-5 p-5">
      <div className="row p-5">
        <div className="col-6">
          <img src="/images/education.svg" alt="" style={{width:"80%"}} />
        </div>
        <div className="col-6">
          <h1 className='fs-3 mb-4'>Free and open market education</h1>
          <p>Varsity, the largest online stock market education book in the world covering everything from the basics to advanced trading.</p>
          <a href="">varsity <i className="fa-solid fa-arrow-right-long mt-2"></i></a>
          <p className='mt-5'>TradingQ&A, the most active trading and investment community in India for all your market related queries.</p>
          <a href="">TradingQ&A <i className="fa-solid fa-arrow-right-long mt-2"></i></a>
        </div>
       
        
      </div>
    </div>
  )
}

export default Education;
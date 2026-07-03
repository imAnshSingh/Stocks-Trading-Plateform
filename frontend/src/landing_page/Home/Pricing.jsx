import React from 'react'

const Pricing = () => {
  return (
    <div className="container">
      <div className="row">
        <div className="col-4">
          <h1 className='fs-3 mb-4'>Unbeatable pricing</h1>
          <p>We pioneered the concept of discount broking and price transparency in India. Flat fees and no hidden charges.</p>
          <a href="">See price <i className="fa-solid fa-arrow-right-long mt-2"></i></a>
        </div>
        <div className="col-2"></div>
        <div className="col-6">
          <div className="row text-center">
              <div className="col border  p-4">
                <h1 className='mb-3'>₹0</h1>
                <p>Free equity delivery and <br /> direct mutual fund</p>
              </div>
              <div className="col border p-4">
                <h1 className='mb-3'>₹20</h1>
                <p>Intraday and F&O</p>
              </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Pricing
import React from 'react'

const Hero = () => {
  return (
    <div className="container p-5 ">
      <div className="row text-center mb-5">
        <img src="/images/homeHero.png" alt="hero" className='mb-5' />
        <h1 className='mt-5'>
            Invest in everything
        </h1>
        <p className='fs-5'>
            Online platform to invest in stocks, derivatives, mutual funds, ETFs, bonds, and more.
        </p>
        <button className='btn btn-primary mt-3 p-2 fs-5 mb-5' style={{width:"20%", margin:" 0 auto"}}> Sign up for free</button>
      </div>
    </div>
  )
}

export default Hero;
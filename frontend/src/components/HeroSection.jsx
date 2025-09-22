import React from 'react';

const HeroSection = () => (
  <section className="hero">
    <div className="hero-text">
      <h2>Make your business<br />powerful with Shade.</h2>
      <p>
        With lots of unique blocks, you can easily build a page without coding. Build your next consultancy website within few minutes.
      </p>
      <button className="hero-cta">Get A Free Quote</button>
      <div className="hero-link">WATCH HOW WE CAN HELP</div>
    </div>
    <div className="hero-image">

      <img src="/Image.png" alt="Person" className="main-hero-img" />
      <svg className="hero-bg-svg" width="220" height="220" viewBox="0 0 220 220" fill="none" xmlns="http://www.w3.org/2000/svg" style={{position:'absolute',top:'30px',left:'-60px',zIndex:0}}>
        <ellipse cx="110" cy="110" rx="100" ry="100" stroke="#22C55E" strokeWidth="8" fill="none"/>
      </svg>
      <div className="hero-dot-bg" style={{position:'absolute',top:'10px',right:'-30px',zIndex:1}}>
        {[...Array(5)].map((_,i) => (
          <div key={i} style={{display:'flex'}}>
            {[...Array(5)].map((_,j) => (
              <div key={j} style={{width:6,height:6,background:'#232323',borderRadius:'50%',margin:2,opacity:0.2}}></div>
            ))}
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default HeroSection;
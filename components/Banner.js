import React from "react";
import "./MoneyhubBanner.css";

export default function MoneyhubBanner() {
  return (
    <div className="mh-banner">
      <div className="mh-banner-logo">
        <span role="img" aria-label="Infinity">∞</span>
      </div>
      <h2 className="mh-banner-title">
        Welcome to <span className="mh-gradient-text">Moneyhub</span>
      </h2>
      <div className="mh-banner-green">₹ You can earn between</div>
      <div className="mh-banner-row">
        <div className="mh-banner-col mh-orange">
          ₹ 20,000
          <div className="mh-banner-permonth">per month</div>
        </div>
        <span className="mh-banner-divider">to</span>
        <div className="mh-banner-col mh-purple">
          ₹ 1,00,000
          <div className="mh-banner-permonth">per month</div>
        </div>
      </div>
      <h3 className="mh-banner-desc">Start your journey now.</h3>
      <div className="mh-banner-actions">
        <button className="mh-launch-btn">🚀 Launch Your Journey</button>
        <button className="mh-features-btn">⎈ Explore Features</button>
      </div>
    </div>
  );
}

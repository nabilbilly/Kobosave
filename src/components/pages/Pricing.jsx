import React from 'react';

const Pricing = () => {
  return (
    <div className="page" id="page-pricing" style={{ display: 'block' }}>
      <div className="hero-panel">
        <div className="hero-tag">Simple, fair pricing</div>
        <h1>
          Save more.
          <br />
          <em>Pay less.</em>
        </h1>
        <p>KoboSave is free to start. Upgrade when your savings habit deserves more power.</p>
      </div>
      <div className="section">
        <div className="pricing-grid">
          <div className="pricing-card">
            <div className="badge badge-navy mb-16">Free forever</div>
            <div className="pricing-name">Basic</div>
            <div className="pricing-price">
              GHS 0 <span>/ month</span>
            </div>
            <div className="pricing-desc">Perfect for getting started with automatic savings.</div>
            <div className="pricing-feature">
              <div className="pf-check">✓</div>Round-up savings (nearest GHS 1)
            </div>
            <div className="pricing-feature">
              <div className="pf-check">✓</div>1 savings goal
            </div>
            <div className="pricing-feature">
              <div className="pf-check">✓</div>App + USSD + web access
            </div>
            <div className="pricing-feature">
              <div className="pf-check">✓</div>Transaction history (30 days)
            </div>
            <div className="pricing-feature">
              <div className="pf-check">✓</div>1 free withdrawal per month
            </div>
            <div className="pricing-feature">
              <div className="pf-check">✓</div>Push + SMS notifications
            </div>
            <button className="btn btn-ghost w-full mt-16">Get started free</button>
          </div>
          <div className="pricing-card featured">
            <div className="pricing-popular">Most popular</div>
            <div className="badge badge-blue mb-16">Best value</div>
            <div className="pricing-name">Smart Saver</div>
            <div className="pricing-price">
              GHS 3 <span>/ month</span>
            </div>
            <div className="pricing-desc">For users who want full control and more savings power.</div>
            <div className="pricing-feature">
              <div className="pf-check">✓</div>All round-up rules (GHS 1, 5, 10)
            </div>
            <div className="pricing-feature">
              <div className="pf-check">✓</div>5 savings goals with targets
            </div>
            <div className="pricing-feature">
              <div className="pf-check">✓</div>All 5 access channels
            </div>
            <div className="pricing-feature">
              <div className="pf-check">✓</div>Full transaction history
            </div>
            <div className="pricing-feature">
              <div className="pf-check">✓</div>3 free withdrawals per month
            </div>
            <div className="pricing-feature">
              <div className="pf-check">✓</div>Savings insights + analytics
            </div>
            <div className="pricing-feature">
              <div className="pf-check">✓</div>Offline savings queue
            </div>
            <button className="btn btn-primary w-full mt-16">Upgrade to Smart Saver</button>
          </div>
          <div className="pricing-card">
            <div className="badge badge-teal mb-16">Power user</div>
            <div className="pricing-name">Pro</div>
            <div className="pricing-price">
              GHS 7 <span>/ month</span>
            </div>
            <div className="pricing-desc">Unlimited everything for serious savers and businesses.</div>
            <div className="pricing-feature">
              <div className="pf-check">✓</div>Everything in Smart Saver
            </div>
            <div className="pricing-feature">
              <div className="pf-check">✓</div>Unlimited savings goals
            </div>
            <div className="pricing-feature">
              <div className="pf-check">✓</div>Unlimited withdrawals
            </div>
            <div className="pricing-feature">
              <div className="pf-check">✓</div>Priority customer support
            </div>
            <div className="pricing-feature">
              <div className="pf-check">✓</div>Goal auto-allocation
            </div>
            <div className="pricing-feature">
              <div className="pf-check">✓</div>Early access to new features
            </div>
            <div className="pricing-feature">
              <div className="pf-check">✓</div>CSV + PDF statements
            </div>
            <button className="btn btn-navy w-full mt-16">Upgrade to Pro</button>
          </div>
        </div>
        <p className="text-sm text-muted text-center mt-16">
          Withdrawal fee of GHS 1.00 applies after monthly free allowance. All plans include AES-256 encryption and Bank
          of Ghana compliant data handling.
        </p>
      </div>
    </div>
  );
};

export default Pricing;

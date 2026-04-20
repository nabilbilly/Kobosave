import React from 'react';

const Home = ({ setActivePage }) => {
  return (
    <div className="page active" id="page-home">
      <div className="hero-panel">
        <div className="hero-tag">Ghana's automated savings platform · 2026</div>
        <h1>
          Save money
          <br />
          <em>without thinking</em> about it
        </h1>
        <p>
          Every time you pay with Mobile Money, KoboSave rounds up and saves the difference — silently, automatically,
          effortlessly. Works on every phone, every network, with or without internet.
        </p>
        <div className="hero-btns">
          <button className="btn btn-primary" style={{ fontSize: '14px', padding: '12px 24px' }}>
            Download the app
          </button>
          <button
            className="btn"
            style={{
              background: 'rgba(255,255,255,.1)',
              color: '#fff',
              border: '1px solid rgba(255,255,255,.2)',
              fontSize: '14px',
              padding: '12px 24px',
            }}
          >
            Dial *code*1#
          </button>
          <button
            className="btn"
            style={{
              background: 'rgba(255,255,255,.1)',
              color: '#fff',
              border: '1px solid rgba(255,255,255,.2)',
              fontSize: '14px',
              padding: '12px 24px',
            }}
            onClick={() => setActivePage('investor')}
          >
            Investor brief ↗
          </button>
        </div>
        <div className="hero-stats">
          <div className="hero-stat">
            <div className="hero-stat-val">17M+</div>
            <div className="hero-stat-lbl">MoMo wallets in Ghana</div>
          </div>
          <div className="hero-stat">
            <div className="hero-stat-val">&lt;15%</div>
            <div className="hero-stat-lbl">Ghanaians save formally</div>
          </div>
          <div className="hero-stat">
            <div className="hero-stat-val">5</div>
            <div className="hero-stat-lbl">Access channels</div>
          </div>
          <div className="hero-stat">
            <div className="hero-stat-val">GHS 0</div>
            <div className="hero-stat-lbl">Minimum balance</div>
          </div>
        </div>
      </div>

      <div className="section">
        <div className="section-label">Five access channels</div>
        <div className="section-title">Cross Platform App</div>
        <div className="channel-grid">
          <div className="channel-card featured">
            <div className="channel-dot" style={{ background: '#1B5EE8' }}></div>
            <span className="badge badge-blue">Primary</span>
            <h4>Android app</h4>
            <div className="who">Smartphone users · Google Play</div>
            <p>
              Full dashboard, goals, history, real-time notifications. One React Native codebase delivers iOS and
              Android simultaneously.
            </p>
          </div>
          <div className="channel-card">
            <div className="channel-dot" style={{ background: '#0A1628' }}></div>
            <h4>iOS app</h4>
            <div className="who">iPhone users · App Store</div>
            <p>
              Same React Native codebase as Android. Identical features, native feel, Apple Pay compatible in Phase 2.
            </p>
          </div>
          <div className="channel-card">
            <div className="channel-dot" style={{ background: '#0BB87E' }}></div>
            <h4>Web app</h4>
            <div className="who">Desktop · kobosave.com</div>
            <p>
              Browser-based access. Shares the NestJS API with mobile. Opens business savings accounts in Phase 2.
            </p>
          </div>
          <div className="channel-card">
            <div className="channel-dot" style={{ background: '#F59E0B' }}></div>
            <h4>USSD *code*1#</h4>
            <div className="who">Any phone · No internet needed</div>
            <p>
              Reaches the 40%+ of Ghanaians without smartphones. Full savings management from any basic GSM phone.
            </p>
          </div>
          <div className="channel-card">
            <div className="channel-dot" style={{ background: '#7C3AED' }}></div>
            <h4>Offline savings</h4>
            <div className="who">Low-connectivity · Rural Ghana</div>
            <p>
              Local-first app queues instructions and syncs when online. SMS commands for balance checks and
              withdrawals.
            </p>
          </div>
        </div>
      </div>

      <div className="section">
        <div className="section-label">Why KoboSave</div>
        <div className="section-title">Saves Spare Change From Every Mobile Money Transaction</div>
        <div className="grid grid-auto mt-16">
          <div className="card">
            <div className="card-icon card-icon-blue">⚡</div>
            <h3>Automatic Round-ups</h3>
            <p>
              Pay GHS 12.30 — KoboSave saves GHS 0.70. No action needed. Ever. Zero behaviour change required from
              users.
            </p>
          </div>
          <div className="card">
            <div className="card-icon card-icon-teal">🔒</div>
            <h3>Bank-grade security</h3>
            <p>
              AES-256 encryption, HMAC-SHA256 signed transactions, TLS 1.3, tokenised wallet references. Never raw PINs.
            </p>
          </div>
          <div className="card">
            <div className="card-icon card-icon-blue">📊</div>
            <h3>Real-time tracking</h3>
            <p>
              Every pesewa saved visible in your dashboard. Full history, savings goals, and analytics across all
              channels.
            </p>
          </div>
          <div className="card">
            <div className="card-icon card-icon-teal">⚡</div>
            <h3>Instant withdrawal</h3>
            <p>
              Savings return to your MoMo wallet in seconds. No forms, no waiting, no queues. Any amount, any time.
            </p>
          </div>
        </div>
      </div>

      <div className="section">
        <div className="section-label">MoMo network partners</div>
        <div className="section-title">Works with all three Ghanaian networks</div>
        <div className="grid grid-3 mt-16">
          <div className="card card-off flex gap-16 items-center">
            <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: '#FFCB00', flexShrink: 0 }}></div>
            <div>
              <div className="fw-600 text-navy">MTN MoMo</div>
              <div className="text-sm text-muted">~55% market share · Phase 1 first</div>
            </div>
          </div>
          <div className="card card-off flex gap-16 items-center">
            <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: '#E2001A', flexShrink: 0 }}></div>
            <div>
              <div className="fw-600 text-navy">Vodafone Cash</div>
              <div className="text-sm text-muted">~25% market share · Phase 1</div>
            </div>
          </div>
          <div className="card card-off flex gap-16 items-center">
            <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: '#EE3124', flexShrink: 0 }}></div>
            <div>
              <div className="fw-600 text-navy">AirtelTigo Money</div>
              <div className="text-sm text-muted">~20% market share · Phase 2</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;

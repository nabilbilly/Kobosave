import React from 'react';

const AboutUs = () => {
  return (
    <div className="page" id="page-about" style={{ display: 'block' }}>
      <div className="hero-panel">
        <div className="hero-tag">Our story · Ghana FinTech</div>
        <h1>
          Building the savings
          <br />
          <em>layer Ghana needs</em>
        </h1>
        <p>
          We believe every Ghanaian deserves a simple, automatic way to save — regardless of income, phone type, or
          internet access. KoboSave closes the savings gap one pesewa at a time.
        </p>
      </div>

      <div className="section">
        <div className="card card-navy text-center" style={{ padding: '40px' }}>
          <div
            className="text-xs fw-600 mb-16"
            style={{ color: 'rgba(255,255,255,.4)', letterSpacing: '.08em', textTransform: 'uppercase' }}
          >
            Our mission
          </div>
          <div
            style={{
              fontFamily: 'Syne, sans-serif',
              fontSize: '22px',
              fontWeight: 600,
              color: '#fff',
              lineHeight: 1.4,
              maxWidth: '560px',
              margin: '0 auto',
            }}
          >
            To make saving money the default behaviour for every Ghanaian — not a conscious decision, not a monthly
            chore, but something that happens automatically with every purchase they already make.
          </div>
        </div>
      </div>

      <div className="section">
        <div className="section-label">The problem we are solving</div>
        <div className="section-title">Why less than 15% of Ghanaians save formally</div>
        <p className="section-sub">
          It is not a desire problem. Ghanaians want to save. It is a friction problem. Saving requires opening a bank
          account, remembering to transfer money, having discipline every month. Most people fail not because they lack
          the will but because the system makes it hard.
        </p>
        <div className="grid grid-3 mt-16">
          <div className="card card-red">
            <h3>No bank account</h3>
            <p className="mt-8">
              Most Ghanaians don't have or don't trust formal bank accounts. KoboSave uses the MoMo wallet they already
              have and already trust.
            </p>
          </div>
          <div className="card card-amber">
            <h3>Requires discipline</h3>
            <p className="mt-8">
              Manual saving requires remembering, deciding, and acting. KoboSave removes all three — saving happens
              automatically with zero decisions.
            </p>
          </div>
          <div className="card card-blue">
            <h3>Requires internet / smartphone</h3>
            <p className="mt-8">
              Most savings apps need a smartphone and internet. KoboSave works on any phone, any network, with or
              without internet.
            </p>
          </div>
        </div>
      </div>

      <div className="section">
        <div className="section-label">Our values</div>
        <div className="section-title">What guides every decision</div>
        <div className="grid grid-3 mt-16">
          <div className="card">
            <h3>Trust first</h3>
            <p className="mt-8">
              We handle people's money. Every decision starts with: does this protect our users? Security, transparency,
              and accountability are non-negotiable.
            </p>
          </div>
          <div className="card">
            <h3>Radical simplicity</h3>
            <p className="mt-8">
              If a grandmother in Tamale cannot use it, we have not done our job. Every feature must work for every
              Ghanaian — not just smartphone-owning urban users.
            </p>
          </div>
          <div className="card">
            <h3>Financial inclusion</h3>
            <p className="mt-8">
              USSD, offline, and SMS channels are first-class features — not afterthoughts. 40%+ of Ghanaians without
              smartphones deserve the same savings product.
            </p>
          </div>
        </div>
      </div>

      <div className="section">
        <div className="section-label">The team</div>
        <div className="section-title">Built by Ghanaians, for Ghana</div>
        <div className="team-grid">
          <div className="team-card">
            <div className="team-av">CEO</div>
            <h4>Chief Executive Officer</h4>
            <p>FinTech strategy, investor relations, partnerships</p>
          </div>
          <div className="team-card">
            <div className="team-av">CTO</div>
            <h4>Chief Technology Officer</h4>
            <p>NestJS, infrastructure, system architecture</p>
          </div>
          <div className="team-card">
            <div className="team-av">CPO</div>
            <h4>Chief Product Officer</h4>
            <p>Mobile UX, user research, product roadmap</p>
          </div>
          <div className="team-card">
            <div className="team-av">CFO</div>
            <h4>Chief Finance Officer</h4>
            <p>Compliance, Bank of Ghana, reconciliation</p>
          </div>
          <div className="team-card">
            <div className="team-av">BE</div>
            <h4>Backend Engineers</h4>
            <p>NestJS, PostgreSQL, BullMQ, MoMo adapters</p>
          </div>
          <div className="team-card">
            <div className="team-av">FE</div>
            <h4>Frontend Engineers</h4>
            <p>React Native, Next.js, USSD handler</p>
          </div>
        </div>
      </div>

      <div className="section">
        <div className="section-label">Development roadmap</div>
        <div className="section-title">15 sprints to launch</div>
        <div className="timeline mt-16">
          <div className="timeline-item">
            <span className="badge badge-teal">Sprints 1–2</span>
            <h4>Foundation</h4>
            <p>Repo, DB schema, Docker Compose, CI/CD skeleton, mock MoMo server</p>
          </div>
          <div className="timeline-item">
            <span className="badge badge-teal">Sprints 3–4</span>
            <h4>Auth and onboarding</h4>
            <p>Registration, OTP, JWT, wallet linking, preferences API</p>
          </div>
          <div className="timeline-item">
            <span className="badge badge-teal">Sprints 5–6</span>
            <h4>Webhook and queue</h4>
            <p>Webhook listener, HMAC validation, Redis Streams, idempotency layer</p>
          </div>
          <div className="timeline-item">
            <span className="badge badge-blue">Sprints 7–8</span>
            <h4>Savings engine</h4>
            <p>Round-up logic, safeguards, MoMo adapter, debit flow, ledger writes</p>
          </div>
          <div className="timeline-item">
            <span className="badge badge-blue">Sprints 9–10</span>
            <h4>Wallet and notifications</h4>
            <p>Wallet CRUD, withdrawal flow, SMS/push, reversal handling, reconciliation</p>
          </div>
          <div className="timeline-item">
            <span className="badge badge-blue">Sprints 11–12</span>
            <h4>Mobile app</h4>
            <p>React Native: dashboard, history, goals, withdraw, settings, offline queue</p>
          </div>
          <div className="timeline-item">
            <span className="badge badge-amber">Sprints 13–14</span>
            <h4>Testing and security</h4>
            <p>Unit / integration / E2E tests, load testing, penetration test, OWASP review</p>
          </div>
          <div className="timeline-item">
            <span className="badge badge-amber">Sprint 15</span>
            <h4>Soft launch</h4>
            <p>Pilot group onboarding, monitoring dashboards live, incident runbooks ready</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutUs;

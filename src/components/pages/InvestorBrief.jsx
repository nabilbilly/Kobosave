import React from 'react';

const InvestorBrief = ({ setActivePage }) => {
  return (
    <div className="page" id="page-investor" style={{ display: 'block' }}>
      <div className="hero-panel">
        <div className="hero-tag">Investor brief · April 2026 · Confidential</div>
        <h1>
          The savings <em>infrastructure</em>
          <br />
          Ghana is missing
        </h1>
        <p>
          KoboSave is a multi-channel automated savings platform built on Ghana's Mobile Money infrastructure. We make
          saving the default — not a decision users have to make consciously.
        </p>
        <div className="hero-btns">
          <button className="btn btn-primary" onClick={() => setActivePage('path1')}>
            Path 1 model ↗
          </button>
          <button
            className="btn"
            style={{ background: 'rgba(255,255,255,.1)', color: '#fff', border: '1px solid rgba(255,255,255,.2)' }}
            onClick={() => setActivePage('architecture')}
          >
            Technical architecture ↗
          </button>
        </div>
      </div>

      <div className="section">
        <div className="section-label">1. Executive Summary</div>
        <div className="section-title">The smart savings layer for Ghana</div>
        <p className="section-sub">
          KoboSave is a mobile savings application that silently saves spare change from every Mobile Money transaction
          a user makes. KoboSave is the smart savings layer on top of Ghana's existing Mobile Money infrastructure.
          Users save money they would never have noticed was missing.
        </p>

        <div className="mt-24">
          <h4 style={{ fontFamily: 'Syne, sans-serif', color: 'var(--navy)' }}>
            How KoboSave system would operate legally
          </h4>
          <p className="text-muted mt-8">
            KoboSave can operate in many ways, but two general operation modes are detailed below.
          </p>

          <div className="grid grid-2 mt-16">
            <div className="card card-blue">
              <span className="badge badge-blue mb-8">Path 1</span>
              <h3 style={{ fontSize: '15px' }}>MoMo-Dependent Platform</h3>
              <p className="text-sm">Operating under existing provider licenses without an independent wallet.</p>
            </div>
            <div className="card card-teal">
              <span className="badge badge-teal mb-8">Path 2</span>
              <h3 style={{ fontSize: '15px' }}>Full FinTech E-Wallet</h3>
              <p className="text-sm">Operating with an independent Bank of Ghana license and own e-wallet infrastructure.</p>
            </div>
          </div>
        </div>

        <div className="callout callout-blue mt-24">
          <div className="callout-icon">⚖️</div>
          <div>
            <div className="fw-700 text-navy mb-4">1.1 Path 1: Operating as a MoMo-Dependent Platform</div>
            <p className="text-sm">
              KoboSave does not hold money itself. Instead, it partners with existing Mobile Money providers (MTN, 
              Telecel, and AirtelTigo), who hold all user funds inside a specially created <strong>KoboSave holding account</strong>. 
              KoboSave provides the intelligence, the rules engine, the mobile app, and the user experience. 
              The MoMo provider provides the financial infrastructure, the license, and the trust.
            </p>
            <p className="text-sm mt-8">
              In this mode, KoboSave partners with service providers through a <strong>holding wallet service</strong>. 
              MTN, Telecel, or AirtelTigo are the ones physically holding your users' money. 
              KoboSave never touches the actual cash.
            </p>
            <div className="mt-12 p-12" style={{ background: 'var(--white)', borderRadius: '8px', border: '1px solid var(--border)' }}>
              <p className="text-xs text-navy">
                <strong>Holding Wallet Service Provider:</strong> KoboSave needs a licensed financial partner who has 
                the legal right to hold and move money on its behalf. That licensed partner is the Holding Wallet Service Provider.
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="section">
        <div className="section-label">The problem</div>
        <div className="section-title">Ghana has a savings crisis</div>
        <div className="grid grid-3 mt-16">
          <div className="card card-red">
            <div className="fw-600 text-navy" style={{ fontSize: '28px', fontFamily: 'Syne, sans-serif' }}>
              &lt;15%
            </div>
            <div className="text-sm text-muted mt-4">of Ghanaians save formally through any financial institution</div>
          </div>
          <div className="card card-amber">
            <div className="fw-600 text-navy" style={{ fontSize: '28px', fontFamily: 'Syne, sans-serif' }}>
              GHS 80B+
            </div>
            <div className="text-sm text-muted mt-4">moves through MoMo annually — none of it automatically saved</div>
          </div>
          <div className="card card-blue">
            <div className="fw-600 text-navy" style={{ fontSize: '28px', fontFamily: 'Syne, sans-serif' }}>
              17M+
            </div>
            <div className="text-sm text-muted mt-4">
              active MoMo wallets — already the most used financial tool in Ghana
            </div>
          </div>
        </div>
        <div className="callout callout-blue mt-16">
          <div className="callout-icon">💡</div>
          <p>
            <strong>The insight:</strong> Ghanaians don't fail to save because they lack desire — they fail because
            saving requires effort, discipline, and usually a bank account. KoboSave removes all three barriers
            simultaneously.
          </p>
        </div>
      </div>

      <div className="section">
        <div className="section-label">The solution</div>
        <div className="section-title">KoboSave is the savings layer Ghana's MoMo never had</div>
        <p className="section-sub">
          Every time a user makes a MoMo payment, KoboSave rounds up and saves the difference. The user does nothing. No
          bank account required. Works on any phone. Works without internet.
        </p>
        <div className="grid grid-2 mt-16">
          <div className="card">
            <h3>What KoboSave IS</h3>
            <div className="mt-12 flex flex-col gap-8">
              <div className="flex gap-8 items-center">
                <span className="badge badge-teal">✓</span>
                <span className="text-sm">A savings rules engine</span>
              </div>
              <div className="flex gap-8 items-center">
                <span className="badge badge-teal">✓</span>
                <span className="text-sm">An append-only financial ledger</span>
              </div>
              <div className="flex gap-8 items-center">
                <span className="badge badge-teal">✓</span>
                <span className="text-sm">A mobile + web + USSD + offline platform</span>
              </div>
              <div className="flex gap-8 items-center">
                <span className="badge badge-teal">✓</span>
                <span className="text-sm">A MoMo debit instruction layer</span>
              </div>
              <div className="flex gap-8 items-center">
                <span className="badge badge-teal">✓</span>
                <span className="text-sm">A user-facing financial product</span>
              </div>
            </div>
          </div>
          <div className="card">
            <h3>What KoboSave is NOT</h3>
            <div className="mt-12 flex flex-col gap-8">
              <div className="flex gap-8 items-center">
                <span className="badge badge-red">✕</span>
                <span className="text-sm">A bank or financial institution</span>
              </div>
              <div className="flex gap-8 items-center">
                <span className="badge badge-red">✕</span>
                <span className="text-sm">A holder of user funds (Path 1)</span>
              </div>
              <div className="flex gap-8 items-center">
                <span className="badge badge-red">✕</span>
                <span className="text-sm">A payments processor</span>
              </div>
              <div className="flex gap-8 items-center">
                <span className="badge badge-red">✕</span>
                <span className="text-sm">An e-money issuer (until Path 2)</span>
              </div>
              <div className="flex gap-8 items-center">
                <span className="badge badge-red">✕</span>
                <span className="text-sm">A replacement for MoMo wallets</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="section">
        <div className="section-label">Revenue model</div>
        <div className="section-title">Four streams from day one</div>
        <div className="table-wrap mt-16">
          <table>
            <thead>
              <tr>
                <th>Revenue stream</th>
                <th>How it works</th>
                <th>Phase</th>
                <th>Est. margin</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="fw-600">Float interest share</td>
                <td className="td-muted">
                  Holding wallet earns interest at MoMo provider. KoboSave negotiates a share via partnership agreement.
                </td>
                <td>
                  <span className="badge badge-teal">Phase 1</span>
                </td>
                <td className="fw-600 text-teal">High</td>
              </tr>
              <tr>
                <td className="fw-600">Monthly subscription</td>
                <td className="td-muted">
                  GHS 0–7/month tiers. Free basic, GHS 3 Smart Saver, GHS 7 Pro. Recurring, predictable revenue.
                </td>
                <td>
                  <span className="badge badge-teal">Phase 1</span>
                </td>
                <td className="fw-600 text-teal">Very high</td>
              </tr>
              <tr>
                <td className="fw-600">Withdrawal fee</td>
                <td className="td-muted">
                  GHS 1.00 flat fee per withdrawal above monthly allowance. Low friction, high volume at scale.
                </td>
                <td>
                  <span className="badge badge-teal">Phase 1</span>
                </td>
                <td className="fw-600 text-teal">High</td>
              </tr>
              <tr>
                <td className="fw-600">Interest on savings</td>
                <td className="td-muted">
                  KoboSave earns yield on pooled savings balance, passes portion to users as competitive advantage.
                </td>
                <td>
                  <span className="badge badge-blue">Phase 2</span>
                </td>
                <td className="fw-600 text-blue">Very high</td>
              </tr>
              <tr>
                <td className="fw-600">Lending / credit</td>
                <td className="td-muted">
                  Savings history becomes credit score. Micro-loans to verified savers. Highest margin product.
                </td>
                <td>
                  <span className="badge badge-blue">Phase 2+</span>
                </td>
                <td className="fw-600 text-blue">Highest</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <div className="section">
        <div className="section-label">Launch strategy</div>
        <div className="section-title">Two phases, one clear path</div>
        <div className="grid grid-2 mt-16">
          <div className="card card-blue">
            <span className="badge badge-blue mb-16">Phase 1 — Now</span>
            <h3>MoMo-dependent platform</h3>
            <p className="mt-8">
              Partner with MTN, Vodafone, AirtelTigo. Operate under their licences. Hold funds inside their holding
              wallets. Fast to market, low regulatory risk, low capital requirement. Prove the product. Build 10,000+
              users.
            </p>
            <div className="mt-16 flex flex-col gap-8">
              <div className="text-sm">
                <span className="fw-600">Licence needed:</span> None (operates under MoMo provider)
              </div>
              <div className="text-sm">
                <span className="fw-600">Time to market:</span> 15 sprints (~8 months)
              </div>
              <div className="text-sm">
                <span className="fw-600">Capital requirement:</span> Low — no float reserve needed
              </div>
            </div>
          </div>
          <div className="card card-teal">
            <span className="badge badge-teal mb-16">Phase 2 — Scale</span>
            <h3>Own licensed wallet</h3>
            <p className="mt-8">
              Apply for Bank of Ghana PSP or DEMI licence. KoboSave holds user funds directly. Unlocks interest on
              savings, investment products, micro-loans, and card issuance. Full FinTech autonomy.
            </p>
            <div className="mt-16 flex flex-col gap-8">
              <div className="text-sm">
                <span className="fw-600">Licence needed:</span> Bank of Ghana PSP / DEMI
              </div>
              <div className="text-sm">
                <span className="fw-600">Trigger:</span> 10,000+ active users, proven product
              </div>
              <div className="text-sm">
                <span className="fw-600">Unlocks:</span> Interest, lending, investment, cards
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default InvestorBrief;

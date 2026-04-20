import React from 'react';

const Path1 = () => {
  return (
    <div className="page" id="page-path1" style={{ display: 'block' }}>
      <div className="hero-panel">
        <div className="hero-tag">Launch model · Phase 1</div>
        <h1>
          Path 1
          <br />
          <em>MoMo-dependent platform</em>
        </h1>
        <p>
          KoboSave does not hold money itself. It partners with Ghana's Mobile Money providers who hold all funds inside
          a KoboSave holding account. KoboSave provides the intelligence, rules, and user experience.
        </p>
      </div>

      <div className="section">
        <div className="section-label">The core model</div>
        <div className="section-title">Three parties. One savings product.</div>
        <div className="grid grid-3 mt-16">
          <div className="card card-blue">
            <div className="text-xs text-blue fw-600 mb-8">PARTY 1</div>
            <h3>Kofi (User)</h3>
            <p className="mt-8">
              Owns the money. Uses the KoboSave app. Makes normal MoMo transactions. Sees his savings grow. Withdraws
              whenever he wants.
            </p>
          </div>
          <div className="card card-navy">
            <div className="text-xs fw-600 mb-8" style={{ color: 'rgba(255,255,255,.5)' }}>
              PARTY 2
            </div>
            <h3 style={{ color: '#fff' }}>KoboSave Platform</h3>
            <p className="mt-8">
              Calculates round-ups. Instructs deductions. Tracks balances in PostgreSQL. Sends notifications. Reconciles
              nightly. Provides the app, web, USSD, and offline channels.
            </p>
          </div>
          <div className="card card-amber">
            <div className="text-xs text-amber fw-600 mb-8">PARTY 3</div>
            <h3>MTN / Vodafone / AirtelTigo</h3>
            <p className="mt-8">
              Holds the real money. Fires webhooks on transactions. Executes debit instructions. Manages the KoboSave
              holding account. Provides regulatory cover.
            </p>
          </div>
        </div>
      </div>

      <div className="section">
        <div className="section-label">The holding wallet</div>
        <div className="section-title">Where the real money lives</div>
        <p className="section-sub">
          MTN creates a special partner account for KoboSave. All user savings pool into this one holding wallet.
          KoboSave's PostgreSQL tracks each user's exact share. Both numbers must always match.
        </p>
        <div className="callout callout-amber mt-16">
          <div className="callout-icon">🏦</div>
          <p>
            <strong>The holding wallet is the vault. KoboSave's database is the ledger.</strong> One holds real GHS. The
            other tracks who owns which portion of it. They must agree to the last pesewa every night.
          </p>
        </div>
        <div className="grid grid-2 mt-16">
          <div className="card">
            <h3>KoboSave DB balance</h3>
            <p className="mt-8">
              A number in PostgreSQL. Kofi: GHS 47.30. Ama: GHS 120.00. Kwame: GHS 33.70. Total: GHS 201.00. Updated by
              NestJS wallet service after every confirmed debit.
            </p>
          </div>
          <div className="card">
            <h3>MTN holding wallet</h3>
            <p className="mt-8">
              Real GHS inside MTN's banking system. Total: GHS 201.00. Updated by MTN after every debit instruction.
              Queried nightly by KoboSave's reconciliation job.
            </p>
          </div>
        </div>
      </div>

      <div className="section">
        <div className="section-label">Partnership requirements</div>
        <div className="section-title">What KoboSave negotiates from each MoMo provider</div>
        <div className="table-wrap mt-16">
          <table>
            <thead>
              <tr>
                <th>Requirement</th>
                <th>What it enables</th>
                <th>Without it</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="fw-600">Webhook subscription</td>
                <td className="td-muted">KoboSave receives every outgoing transaction event for registered users</td>
                <td>
                  <span className="badge badge-red">KoboSave is blind — cannot detect transactions</span>
                </td>
              </tr>
              <tr>
                <td className="fw-600">Debit API access</td>
                <td className="td-muted">KoboSave can instruct a second deduction of the round-up amount</td>
                <td>
                  <span className="badge badge-red">Cannot save anything — no way to move money</span>
                </td>
              </tr>
              <tr>
                <td className="fw-600">Holding account</td>
                <td className="td-muted">A pooled partner wallet inside the provider's system for all KoboSave savings</td>
                <td>
                  <span className="badge badge-red">Nowhere for the money to go</span>
                </td>
              </tr>
              <tr>
                <td className="fw-600">Sandbox API access</td>
                <td className="td-muted">Developers can build and test without real money</td>
                <td>
                  <span className="badge badge-amber">Can only test in production — dangerous</span>
                </td>
              </tr>
              <tr>
                <td className="fw-600">Partnership agreement</td>
                <td className="td-muted">Legal framework, liability, revenue share on float interest</td>
                <td>
                  <span className="badge badge-red">No legal right to operate on their infrastructure</span>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <div className="section">
        <div className="section-label">Path 1 risks</div>
        <div className="section-title">Honest risk register</div>
        <div className="table-wrap mt-16">
          <table>
            <thead>
              <tr>
                <th>Risk</th>
                <th>Impact</th>
                <th>Mitigation</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="fw-600">MoMo provider changes API terms</td>
                <td>
                  <span className="badge badge-red">Critical</span>
                </td>
                <td className="td-muted">
                  Long-term contracts. Multi-provider support (MTN + Vodafone) reduces single-provider dependency.
                </td>
              </tr>
              <tr>
                <td className="fw-600">Reconciliation mismatch</td>
                <td>
                  <span className="badge badge-red">Critical</span>
                </td>
                <td className="td-muted">
                  Nightly automated reconciliation. Immediate P1 PagerDuty alert. Finance team on-call.
                </td>
              </tr>
              <tr>
                <td className="fw-600">Double debit bug</td>
                <td>
                  <span className="badge badge-red">High</span>
                </td>
                <td className="td-muted">
                  Idempotency keys on every event. 7 safeguard checks before every debit.
                </td>
              </tr>
              <tr>
                <td className="fw-600">User balance insufficient</td>
                <td>
                  <span className="badge badge-amber">Low</span>
                </td>
                <td className="td-muted">
                  Engine checks balance before debit. Insufficient → event skipped. User optionally notified.
                </td>
              </tr>
              <tr>
                <td className="fw-600">Provider goes down</td>
                <td>
                  <span className="badge badge-amber">Medium</span>
                </td>
                <td className="td-muted">Events queued in Redis. Processed when provider recovers. No savings lost.</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Path1;

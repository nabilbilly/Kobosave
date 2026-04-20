import React from 'react';

const Path2 = () => {
  return (
    <div className="page" id="page-path2" style={{ display: 'block' }}>
      <div className="hero-panel">
        <div className="hero-tag">Scale model · Phase 2</div>
        <h1>
          Path 2
          <br />
          <em>KoboSave's own wallet</em>
        </h1>
        <p>
          When KoboSave reaches 10,000+ active users and the product is proven, Path 2 begins — applying for a Bank of
          Ghana licence and operating KoboSave's own licensed e-money wallet. Full FinTech autonomy.
        </p>
      </div>

      <div className="section">
        <div className="section-label">What changes in Path 2</div>
        <div className="section-title">From partner model to licensed institution</div>
        <div className="table-wrap mt-16">
          <table>
            <thead>
              <tr>
                <th>Capability</th>
                <th>Path 1 (Now)</th>
                <th>Path 2 (Scale)</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="fw-600">Round-up savings</td>
                <td>
                  <span className="badge badge-teal">✓ Full</span>
                </td>
                <td>
                  <span className="badge badge-teal">✓ Full</span>
                </td>
              </tr>
              <tr>
                <td className="fw-600">Savings goals</td>
                <td>
                  <span className="badge badge-blue">Basic</span>
                </td>
                <td>
                  <span className="badge badge-teal">✓ Advanced + auto-allocation</span>
                </td>
              </tr>
              <tr>
                <td className="fw-600">Interest on savings</td>
                <td>
                  <span className="badge badge-red">✕ Not available</span>
                </td>
                <td>
                  <span className="badge badge-teal">✓ Competitive rate</span>
                </td>
              </tr>
              <tr>
                <td className="fw-600">Investment products</td>
                <td>
                  <span className="badge badge-red">✕</span>
                </td>
                <td>
                  <span className="badge badge-teal">✓ T-bills, money market</span>
                </td>
              </tr>
              <tr>
                <td className="fw-600">Micro-loans / credit</td>
                <td>
                  <span className="badge badge-red">✕</span>
                </td>
                <td>
                  <span className="badge badge-teal">✓ Based on savings history</span>
                </td>
              </tr>
              <tr>
                <td className="fw-600">Card issuance</td>
                <td>
                  <span className="badge badge-red">✕</span>
                </td>
                <td>
                  <span className="badge badge-teal">✓ KoboSave debit card</span>
                </td>
              </tr>
              <tr>
                <td className="fw-600">Revenue from float</td>
                <td>
                  <span className="badge badge-amber">Shared with MoMo provider</span>
                </td>
                <td>
                  <span className="badge badge-teal">✓ Fully owned by KoboSave</span>
                </td>
              </tr>
              <tr>
                <td className="fw-600">Multi-provider independence</td>
                <td>
                  <span className="badge badge-red">Dependent on providers</span>
                </td>
                <td>
                  <span className="badge badge-teal">✓ Full autonomy</span>
                </td>
              </tr>
              <tr>
                <td className="fw-600">Bank of Ghana licence</td>
                <td>
                  <span className="badge badge-red">✕ None required</span>
                </td>
                <td>
                  <span className="badge badge-teal">✓ PSP or DEMI licence</span>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <div className="section">
        <div className="section-label">Bank of Ghana licensing</div>
        <div className="section-title">The regulatory path to Path 2</div>
        <div className="grid grid-3 mt-16">
          <div className="card card-blue">
            <span className="badge badge-blue mb-12">Option A</span>
            <h3>Payment Service Provider (PSP)</h3>
            <p className="mt-8">
              Allows KoboSave to process payments and hold e-money. Medium difficulty. The likely first licence to
              pursue.
            </p>
          </div>
          <div className="card card-teal">
            <span className="badge badge-teal mb-12">Option B</span>
            <h3>Dedicated E-Money Issuer (DEMI)</h3>
            <p className="mt-8">
              Full e-money issuance rights. Higher bar. Unlocks interest-bearing accounts and investment products. Phase
              2 target.
            </p>
          </div>
          <div className="card card-amber">
            <span className="badge badge-amber mb-12">Option C</span>
            <h3>Enhanced PSP</h3>
            <p className="mt-8">
              Broader payment services including cross-border. Highest bar. Long-term target for KoboSave's regional
              expansion.
            </p>
          </div>
        </div>
      </div>

      <div className="section">
        <div className="section-label">Path 2 technical additions</div>
        <div className="section-title">What the engineering team needs to build</div>
        <div className="grid grid-2 mt-16">
          <div className="card">
            <h3>Double-entry ledger</h3>
            <p className="mt-8">
              Every debit has a credit. Every credit has a debit. No exceptions. This is the accounting foundation of a
              licensed e-money issuer. PostgreSQL's ACID compliance makes it the right database for this.
            </p>
          </div>
          <div className="card">
            <h3>Float management system</h3>
            <p className="mt-8">
              KoboSave will hold real GHS on its own balance sheet. A float management service tracks the total held,
              earns yield through T-bill investments, and distributes interest to users.
            </p>
          </div>
          <div className="card">
            <h3>KYC / AML engine</h3>
            <p className="mt-8">
              Know Your Customer and Anti-Money Laundering verification required by Bank of Ghana. ID verification,
              address verification, transaction monitoring, suspicious activity reporting.
            </p>
          </div>
          <div className="card">
            <h3>Credit scoring engine</h3>
            <p className="mt-8">
              KoboSave's savings history becomes a proprietary credit score. Users who save consistently qualify for
              micro-loans. This is the highest-margin product in the entire roadmap.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Path2;

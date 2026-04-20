import React from 'react';

const Partners = () => {
  return (
    <div className="page" id="page-partners" style={{ display: 'block' }}>
      <div className="hero-panel">
        <div className="hero-tag">Partnership model</div>
        <h1>
          Building on
          <br />
          <em>Ghana's infrastructure</em>
        </h1>
        <p>
          KoboSave's success depends on strategic partnerships with MoMo providers, aggregators, and financial
          infrastructure providers. Every partner serves a specific technical and commercial purpose.
        </p>
      </div>

      <div className="section">
        <div className="section-label">MoMo provider partners</div>
        <div className="section-title">The core partnerships</div>
        <div className="grid grid-3 mt-16">
          <div className="card">
            <div className="flex gap-12 items-center mb-16">
              <div
                style={{ width: '14px', height: '14px', borderRadius: '50%', background: '#FFCB00', flexShrink: 0 }}
              ></div>
              <h3>MTN Ghana</h3>
            </div>
            <div className="text-sm text-muted mb-8">
              <span className="fw-600">Product:</span> MTN MoMo
            </div>
            <div className="text-sm text-muted mb-8">
              <span className="fw-600">Market share:</span> ~55%
            </div>
            <div className="text-sm text-muted mb-8">
              <span className="fw-600">Phase:</span> <span className="badge badge-teal">Phase 1 — first priority</span>
            </div>
            <div className="text-sm text-muted mb-16">
              <span className="fw-600">API support:</span> Webhook + Debit API confirmed
            </div>
            <p>
              Largest MoMo provider in Ghana. Priority partnership for Phase 1 launch. Webhook and debit API available
              through MTN's developer programme.
            </p>
          </div>
          <div className="card">
            <div className="flex gap-12 items-center mb-16">
              <div
                style={{ width: '14px', height: '14px', borderRadius: '50%', background: '#E2001A', flexShrink: 0 }}
              ></div>
              <h3>Vodafone / Telecel</h3>
            </div>
            <div className="text-sm text-muted mb-8">
              <span className="fw-600">Product:</span> Vodafone Cash
            </div>
            <div className="text-sm text-muted mb-8">
              <span className="fw-600">Market share:</span> ~25%
            </div>
            <div className="text-sm text-muted mb-8">
              <span className="fw-600">Phase:</span> <span className="badge badge-blue">Phase 1 — second priority</span>
            </div>
            <div className="text-sm text-muted mb-16">
              <span className="fw-600">API support:</span> To be confirmed
            </div>
            <p>
              Second largest provider. Adds 25% market coverage to Phase 1. Partnership negotiation in parallel with
              MTN.
            </p>
          </div>
          <div className="card">
            <div className="flex gap-12 items-center mb-16">
              <div
                style={{ width: '14px', height: '14px', borderRadius: '50%', background: '#EE3124', flexShrink: 0 }}
              ></div>
              <h3>AirtelTigo</h3>
            </div>
            <div className="text-sm text-muted mb-8">
              <span className="fw-600">Product:</span> AirtelTigo Money
            </div>
            <div className="text-sm text-muted mb-8">
              <span className="fw-600">Market share:</span> ~20%
            </div>
            <div className="text-sm text-muted mb-8">
              <span className="fw-600">Phase:</span> <span className="badge badge-amber">Phase 2</span>
            </div>
            <div className="text-sm text-muted mb-16">
              <span className="fw-600">API support:</span> To be confirmed
            </div>
            <p>
              Third provider. Phase 2 expansion. Adds full market coverage. Combined with MTN + Vodafone reaches 100% of
              Ghanaian MoMo users.
            </p>
          </div>
        </div>
      </div>

      <div className="section">
        <div className="section-label">Infrastructure partners</div>
        <div className="section-title">The technical ecosystem</div>
        <div className="table-wrap mt-16">
          <table>
            <thead>
              <tr>
                <th>Partner</th>
                <th>Role</th>
                <th>What KoboSave uses them for</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="fw-600">Africa's Talking</td>
                <td>
                  <span className="badge badge-blue">OTP + USSD + SMS</span>
                </td>
                <td className="td-muted">
                  OTP delivery for registration. USSD session routing for *code*1#. SMS notifications and offline
                  commands. Ghana-local coverage.
                </td>
              </tr>
              <tr>
                <td className="fw-600">Hubtel</td>
                <td>
                  <span className="badge badge-amber">Payment aggregator</span>
                </td>
                <td className="td-muted">
                  Alternative / supplementary aggregator for MoMo API access. Provides unified API across multiple
                  providers where direct partnerships are not yet in place.
                </td>
              </tr>
              <tr>
                <td className="fw-600">Google Cloud (GKE)</td>
                <td>
                  <span className="badge badge-navy">Infrastructure</span>
                </td>
                <td className="td-muted">
                  Kubernetes orchestration. Multi-zone deployment for 99.9% uptime. Auto-scaling for transaction spikes.
                  Africa region (af-south1).
                </td>
              </tr>
              <tr>
                <td className="fw-600">Cloudflare</td>
                <td>
                  <span className="badge badge-navy">Security + CDN</span>
                </td>
                <td className="td-muted">
                  WAF (Web Application Firewall). DDoS protection. Bot blocking. SSL termination. CDN for mobile app
                  assets.
                </td>
              </tr>
              <tr>
                <td className="fw-600">PagerDuty</td>
                <td>
                  <span className="badge badge-red">Incident management</span>
                </td>
                <td className="td-muted">
                  P1 alerts for payment failures, reconciliation mismatches, queue backlogs, error rate spikes. On-call
                  rotation management.
                </td>
              </tr>
              <tr>
                <td className="fw-600">Firebase</td>
                <td>
                  <span className="badge badge-amber">Push notifications</span>
                </td>
                <td className="td-muted">
                  Firebase Cloud Messaging for Android push. APNs wrapper for iOS push. Real-time savings notifications
                  to users.
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <div className="section">
        <div className="section-label">What KoboSave offers partners</div>
        <div className="section-title">The partnership value exchange</div>
        <div className="grid grid-2 mt-16">
          <div className="card card-blue">
            <h3>For MoMo providers</h3>
            <div className="mt-12 flex flex-col gap-8">
              <div className="text-sm">Float interest — the holding wallet balance earns interest</div>
              <div className="text-sm">Increased wallet stickiness — users keep more money in MoMo</div>
              <div className="text-sm">New user engagement — deeper platform interaction</div>
              <div className="text-sm">API usage fees — per-call revenue on debit API</div>
              <div className="text-sm">Brand association with financial inclusion mission</div>
            </div>
          </div>
          <div className="card card-teal">
            <h3>What KoboSave needs from them</h3>
            <div className="mt-12 flex flex-col gap-8">
              <div className="text-sm">Webhook subscription — transaction event notifications</div>
              <div className="text-sm">Debit API access — ability to instruct round-up deductions</div>
              <div className="text-sm">Holding account — pooled partner wallet inside their system</div>
              <div className="text-sm">Sandbox environment — for safe development and testing</div>
              <div className="text-sm">Partnership agreement — legal framework and revenue share</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Partners;

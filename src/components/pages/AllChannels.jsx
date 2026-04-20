import React from 'react';

const AllChannels = () => {
  return (
    <div className="page" id="page-channels" style={{ display: 'block' }}>
      <div className="hero-panel">
        <div className="hero-tag">Cross-platform · 5 channels</div>
        <h1>
          One platform.
          <br />
          <em>Every Ghanaian.</em>
        </h1>
        <p>
          KoboSave reaches smartphone users, feature phone users, rural users, offline users, and desktop users — all
          through one unified backend and savings engine.
        </p>
      </div>

      <div className="section">
        <div className="section-label">Channel breakdown</div>
        <div className="section-title">How each channel works technically</div>
        <div className="grid grid-2 mt-16">
          <div className="card">
            <span className="badge badge-blue mb-16">Android + iOS — React Native</span>
            <h3>Mobile app</h3>
            <p className="mt-8">
              Single React Native (TypeScript) codebase compiled to native Android and iOS. Communicates with the NestJS
              backend via REST API over HTTPS. JWT authenticated. Push notifications via Firebase Cloud Messaging
              (Android) and APNs (iOS).
            </p>
            <div className="mt-16">
              <div className="text-xs text-muted mb-8">KEY SCREENS</div>
              <div className="flex gap-8" style={{ flexWrap: 'wrap' }}>
                <span className="badge badge-blue">Dashboard</span>
                <span className="badge badge-blue">Savings history</span>
                <span className="badge badge-blue">Goals</span>
                <span className="badge badge-blue">Withdraw</span>
                <span className="badge badge-blue">Settings</span>
                <span className="badge badge-blue">Profile</span>
              </div>
            </div>
          </div>
          <div className="card">
            <span className="badge badge-teal mb-16">Web — Next.js / React</span>
            <h3>Web app</h3>
            <p className="mt-8">
              Server-side rendered Next.js application. Shares the NestJS REST API with the mobile app — no duplicate
              backend logic. Responsive for desktop and mobile browsers. Cookie-based JWT session management.
            </p>
            <div className="mt-16">
              <div className="text-xs text-muted mb-8">ADDITIONAL WEB FEATURES</div>
              <div className="flex gap-8" style={{ flexWrap: 'wrap' }}>
                <span className="badge badge-teal">Agent portal</span>
                <span className="badge badge-teal">CSV export</span>
                <span className="badge badge-teal">Print statements</span>
                <span className="badge badge-teal">Business accounts (Phase 2)</span>
              </div>
            </div>
          </div>
          <div className="card">
            <span className="badge badge-amber mb-16">USSD — *code*1# via Hubtel / Africa's Talking</span>
            <h3>USSD short code</h3>
            <p className="mt-8">
              Short code leased from NCA (National Communications Authority). Aggregator (Hubtel or Africa's Talking)
              routes USSD sessions to the KoboSave USSD handler — a NestJS service that manages stateful session trees.
              No internet, no app, no smartphone required.
            </p>
            <div className="mt-16">
              <div className="text-xs text-muted mb-8">USSD MENU TREE</div>
              <div className="code-block" style={{ fontSize: '11px' }}>
                <span className="def">*code*1# → Main menu</span>
                <br />
                <span className="cm">1. Check balance</span>
                <br />
                <span className="cm">2. Withdraw savings</span>
                <br />
                <span className="cm">3. Change round-up rule</span>
                <br />
                <span className="cm">4. Set daily cap</span>
                <br />
                <span className="cm">5. Last 5 transactions</span>
                <br />
                <span className="cm">9. Help / contact support</span>
                <br />
                <span className="cm">0. Exit</span>
              </div>
            </div>
          </div>
          <div className="card">
            <span className="badge badge-navy mb-16">Offline — Local-first + SMS</span>
            <h3>Offline savings</h3>
            <p className="mt-8">
              The React Native app uses SQLite (via Expo SQLite) for local encrypted storage. Savings events that cannot
              be synced (no connectivity) are queued locally. A background sync service runs when connectivity is
              detected — using exponential backoff retry and idempotency keys to prevent double processing.
            </p>
            <div className="mt-16">
              <div className="text-xs text-muted mb-8">SMS COMMANDS</div>
              <div className="code-block" style={{ fontSize: '11px' }}>
                <span className="fn">BAL</span> <span className="cm">→ Your balance: GHS 47.30</span>
                <br />
                <span className="fn">OUT 20</span> <span className="cm">→ Withdraw GHS 20 to MoMo</span>
                <br />
                <span className="fn">STOP</span> <span className="cm">→ Pause savings</span>
                <br />
                <span className="fn">START</span> <span className="cm">→ Resume savings</span>
                <br />
                <span className="fn">HELP</span> <span className="cm">→ Support contact info</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="section">
        <div className="section-label">Cross-platform comparison</div>
        <div className="section-title">Feature availability by channel</div>
        <div className="table-wrap mt-16">
          <table>
            <thead>
              <tr>
                <th>Feature</th>
                <th>Android / iOS</th>
                <th>Web</th>
                <th>USSD</th>
                <th>Offline / SMS</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Register / onboard</td>
                <td>
                  <span className="badge badge-teal">✓ Full</span>
                </td>
                <td>
                  <span className="badge badge-teal">✓ Full</span>
                </td>
                <td>
                  <span className="badge badge-teal">✓ Full</span>
                </td>
                <td>
                  <span className="badge badge-amber">SMS only</span>
                </td>
              </tr>
              <tr>
                <td>Check balance</td>
                <td>
                  <span className="badge badge-teal">✓ Real-time</span>
                </td>
                <td>
                  <span className="badge badge-teal">✓ Real-time</span>
                </td>
                <td>
                  <span className="badge badge-teal">✓</span>
                </td>
                <td>
                  <span className="badge badge-teal">✓ SMS</span>
                </td>
              </tr>
              <tr>
                <td>View history</td>
                <td>
                  <span className="badge badge-teal">✓ Full paginated</span>
                </td>
                <td>
                  <span className="badge badge-teal">✓ + Export</span>
                </td>
                <td>
                  <span className="badge badge-amber">Last 5 only</span>
                </td>
                <td>
                  <span className="badge badge-red">✕</span>
                </td>
              </tr>
              <tr>
                <td>Withdraw</td>
                <td>
                  <span className="badge badge-teal">✓ Instant</span>
                </td>
                <td>
                  <span className="badge badge-teal">✓ Instant</span>
                </td>
                <td>
                  <span className="badge badge-teal">✓</span>
                </td>
                <td>
                  <span className="badge badge-teal">✓ SMS</span>
                </td>
              </tr>
              <tr>
                <td>Change settings</td>
                <td>
                  <span className="badge badge-teal">✓ Full</span>
                </td>
                <td>
                  <span className="badge badge-teal">✓ Full</span>
                </td>
                <td>
                  <span className="badge badge-amber">Basic only</span>
                </td>
                <td>
                  <span className="badge badge-amber">STOP/START</span>
                </td>
              </tr>
              <tr>
                <td>Savings goals</td>
                <td>
                  <span className="badge badge-teal">✓ Full</span>
                </td>
                <td>
                  <span className="badge badge-teal">✓ Full</span>
                </td>
                <td>
                  <span className="badge badge-red">✕</span>
                </td>
                <td>
                  <span className="badge badge-red">✕</span>
                </td>
              </tr>
              <tr>
                <td>Push notifications</td>
                <td>
                  <span className="badge badge-teal">✓ FCM/APNs</span>
                </td>
                <td>
                  <span className="badge badge-amber">Browser push</span>
                </td>
                <td>
                  <span className="badge badge-teal">✓ SMS</span>
                </td>
                <td>
                  <span className="badge badge-teal">✓ SMS</span>
                </td>
              </tr>
              <tr>
                <td>Works offline</td>
                <td>
                  <span className="badge badge-teal">✓ Local queue</span>
                </td>
                <td>
                  <span className="badge badge-red">✕</span>
                </td>
                <td>
                  <span className="badge badge-teal">✓ No data</span>
                </td>
                <td>
                  <span className="badge badge-teal">✓ Full</span>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AllChannels;

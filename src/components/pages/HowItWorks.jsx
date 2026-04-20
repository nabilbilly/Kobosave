import React from 'react';

const HowItWorks = () => {
  return (
    <div className="page" id="page-howitworks" style={{ display: 'block' }}>
      <div className="hero-panel">
        <div className="hero-tag">Simple by design</div>
        <h1>
          How <em>KoboSave</em> works
        </h1>
        <p>
          From sign-up to your first saved pesewa in under 5 minutes. No bank account. No complicated forms. Just your
          phone.
        </p>
      </div>

      <div className="section">
        <div className="section-label">The registration journey</div>
        <div className="section-title">Five steps to start saving</div>
        <div className="step-flow mt-16">
          <div className="step-item">
            <div className="step-num">1</div>
            <div className="step-content">
              <h4>Download the app or dial *code*1#</h4>
              <p>
                Available on Android, iOS, and web at kobosave.com. No smartphone? Dial *code*1# from any mobile phone on
                any Ghanaian network. Registration takes under 2 minutes on any channel.
              </p>
              <div className="step-meta">
                <span className="badge badge-blue">Android</span>
                <span className="badge badge-navy">iOS</span>
                <span className="badge badge-teal">Web</span>
                <span className="badge badge-amber">USSD</span>
              </div>
            </div>
          </div>
          <div className="step-item">
            <div className="step-num">2</div>
            <div className="step-content">
              <h4>Verify your identity with OTP</h4>
              <p>
                Enter your phone number. KoboSave sends a 6-digit OTP via Africa's Talking SMS. Verify it to create your
                account. A JWT access token (15-minute expiry) is issued. Your number becomes your KoboSave identity
                across all channels.
              </p>
              <div className="step-meta">
                <span className="badge badge-blue">Africa's Talking SMS</span>
                <span className="badge badge-teal">JWT issued</span>
              </div>
            </div>
          </div>
          <div className="step-item">
            <div className="step-num">3</div>
            <div className="step-content">
              <h4>Link your MoMo wallet securely</h4>
              <p>
                Select your provider — MTN, Vodafone, or AirtelTigo. Authenticate your wallet through the provider's
                secure screen. KoboSave stores only a tokenised wallet reference — never your PIN or raw phone number.
                This is encrypted AES-256 at rest.
              </p>
              <div className="step-meta">
                <span className="badge badge-amber">Tokenised ref only</span>
                <span className="badge badge-blue">AES-256 encrypted</span>
                <span className="badge badge-teal">Webhook activated</span>
              </div>
            </div>
          </div>
          <div className="step-item">
            <div className="step-num">4</div>
            <div className="step-content">
              <h4>Set your round-up rule and daily cap</h4>
              <p>
                Choose to round up to the nearest GHS 1 (default), GHS 5, or GHS 10. Set a daily savings cap — the
                maximum KoboSave will save on your behalf in a single day. You can change both settings at any time in
                the app or via USSD.
              </p>
              <div className="step-meta">
                <span className="badge badge-blue">GHS 1 · GHS 5 · GHS 10</span>
                <span className="badge badge-teal">Daily cap protection</span>
              </div>
            </div>
          </div>
          <div className="step-item">
            <div className="step-num">5</div>
            <div className="step-content">
              <h4>Spend normally — KoboSave does the rest forever</h4>
              <p>
                From this moment on, every outgoing MoMo payment automatically triggers a round-up saving. KoboSave
                receives a signed webhook from your MoMo provider, calculates the round-up, runs safeguard checks,
                deducts the saving as a second separate transaction, updates your ledger, and sends you a notification —
                all within seconds.
              </p>
              <div className="step-meta">
                <span className="badge badge-teal">Fully automatic</span>
                <span className="badge badge-blue">Real-time notification</span>
                <span className="badge badge-amber">Withdraw anytime</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="section">
        <div className="section-label">The round-up explained</div>
        <div className="section-title">How every pesewa is calculated</div>
        <div className="table-wrap mt-16">
          <table>
            <thead>
              <tr>
                <th>Transaction amount</th>
                <th>Rule: GHS 1</th>
                <th>Rule: GHS 5</th>
                <th>Rule: GHS 10</th>
                <th>Result</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>GHS 12.30</td>
                <td className="td-code">GHS 0.70</td>
                <td className="td-code">GHS 2.70</td>
                <td className="td-code">GHS 7.70</td>
                <td>
                  <span className="badge badge-teal">Saves</span>
                </td>
              </tr>
              <tr>
                <td>GHS 47.80</td>
                <td className="td-code">GHS 0.20</td>
                <td className="td-code">GHS 2.20</td>
                <td className="td-code">GHS 2.20</td>
                <td>
                  <span className="badge badge-teal">Saves</span>
                </td>
              </tr>
              <tr>
                <td>GHS 5.00</td>
                <td className="td-code">GHS 0.00</td>
                <td className="td-code">GHS 0.00</td>
                <td className="td-code">GHS 5.00</td>
                <td>
                  <span className="badge badge-amber">Skip (GHS 1) / Saves (GHS 10)</span>
                </td>
              </tr>
              <tr>
                <td>GHS 100.00</td>
                <td className="td-code">GHS 0.00</td>
                <td className="td-code">GHS 0.00</td>
                <td className="td-code">GHS 0.00</td>
                <td>
                  <span className="badge badge-red">Skip — clean amount</span>
                </td>
              </tr>
              <tr>
                <td>GHS 3.55</td>
                <td className="td-code">GHS 0.45</td>
                <td className="td-code">GHS 1.45</td>
                <td className="td-code">GHS 6.45</td>
                <td>
                  <span className="badge badge-teal">Saves</span>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        <div className="callout callout-blue mt-16">
          <div className="callout-icon">📌</div>
          <p>
            <strong>Safeguard:</strong> If the round-up amount is GHS 0.00 (clean amount), no deduction is made. If
            adding this round-up would exceed the user's daily cap, the deduction is skipped or partially capped to stay
            within the limit.
          </p>
        </div>
      </div>

      <div className="section">
        <div className="section-label">Offline savings</div>
        <div className="section-title">No internet? No problem.</div>
        <div className="grid grid-3 mt-16">
          <div className="card">
            <h3>SMS commands</h3>
            <p className="mt-8">
              Text <code>BAL</code> to 713 — check balance.
              <br />
              Text <code>OUT [amount]</code> — withdraw.
              <br />
              Text <code>STOP</code> — pause savings.
              <br />
              Works from any phone, no data needed.
            </p>
          </div>
          <div className="card">
            <h3>Local queue sync</h3>
            <p className="mt-8">
              The mobile app stores pending savings events in encrypted local storage. The moment connectivity is
              restored, the app syncs all queued events with the NestJS backend and processes them in order.
            </p>
          </div>
          <div className="card">
            <h3>USSD *code*1#</h3>
            <p className="mt-8">
              Full savings management from any GSM phone. Check balance, withdraw, change settings, view last 5
              transactions. No smartphone, no data, no app — just a SIM card and a phone.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HowItWorks;

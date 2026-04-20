import React from 'react';

const KofiJourney = () => {
  return (
    <div className="page" id="page-kofi" style={{ display: 'block' }}>
      <div className="hero-panel">
        <div className="hero-tag">System Demonstration · Real user flow</div>
        <h1>
          Kofi pays GHS 12.30
          <br />
          <em>KoboSave saves GHS 0.70</em>
        </h1>
        <p>
          This section walks through every step of the KoboSave lifecycle. Each step identifies who acts, what they do
          technically, and what changes in each system.
        </p>
      </div>

      <div className="section">
        <div className="section-label">Synchronized Lifecycle</div>
        <div className="section-title">Kobo's Journey: Side-by-Side</div>
        
        <div className="journey-container">
          <div className="timeline-vertical"></div>

          {/* STEP 1 */}
          <div className="journey-step">
            <div className="step-indicator">1</div>
            <div className="split-layout">
              <div className="side-panel">
                <span className="panel-label">Kofi's Action</span>
                <div className="card card-off">
                  <p className="fw-600 text-navy mb-4">Kofi pays for food</p>
                  <p className="text-sm">
                    Kofi uses his MTN MoMo to pay <strong>GHS 12.30</strong> for food at a chop bar. 
                    Money leaves Kofi's MTN wallet.
                  </p>
                </div>
              </div>
              <div className="side-panel">
                <span className="panel-label">System Side</span>
                <div className="card">
                  <div className="flex gap-8 items-start">
                    <span className="badge badge-amber">MTN MoMo</span>
                    <p className="text-sm">
                      MTN deducts GHS 12.30 from Kofi's wallet. Food seller receives GHS 12.30. 
                      MTN processes the payment normally.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* STEP 2 */}
          <div className="journey-step">
            <div className="step-indicator">2</div>
            <div className="split-layout">
              <div className="side-panel">
                <span className="panel-label">Wallet Update</span>
                <div className="balance-card">
                  <div className="balance-item">
                    <span className="balance-lbl">MTN Wallet Before</span>
                    <span className="balance-val">GHS 200.00</span>
                  </div>
                  <div className="balance-item">
                    <span className="balance-lbl text-red">Deduction (Food)</span>
                    <span className="balance-val text-red">- GHS 12.30</span>
                  </div>
                  <div className="balance-item">
                    <span className="balance-lbl fw-700">MTN Wallet After</span>
                    <span className="balance-val fw-700">GHS 187.70</span>
                  </div>
                </div>
              </div>
              <div className="side-panel">
                <span className="panel-label">System Hook</span>
                <div className="card card-blue">
                  <p className="fw-600 text-blue mb-4">MTN tells KoboSave</p>
                  <p className="text-sm">
                    MTN sends a message (webhook) to KoboSave saying: 
                    <em> "Hey, Kofi just spent GHS 12.30"</em>.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* STEP 3 */}
          <div className="journey-step">
            <div className="step-indicator">3</div>
            <div className="split-layout">
              <div className="side-panel">
                <span className="panel-label">Intelligence</span>
                <div className="card">
                  <p className="fw-600 text-navy mb-4">KoboSave does the math</p>
                  <div className="flex flex-col gap-4">
                    <div className="flex justify-between text-xs">
                      <span>Spent</span>
                      <span>GHS 12.30</span>
                    </div>
                    <div className="flex justify-between text-xs">
                      <span>Round-up target</span>
                      <span>GHS 13.00</span>
                    </div>
                    <div className="divider" style={{ margin: '4px 0' }}></div>
                    <div className="flex justify-between fw-700 text-blue">
                      <span>Savings calculated</span>
                      <span>GHS 0.70</span>
                    </div>
                  </div>
                </div>
              </div>
              <div className="side-panel">
                <span className="panel-label">Direct Instruction</span>
                <div className="callout callout-blue">
                  <div className="callout-icon">📤</div>
                  <p className="text-sm">
                    <strong>KoboSave says to MTN:</strong> KoboSave sends a NEW separate instruction to MTN: 
                    <em> "Please deduct ADDITIONAL GHS 0.70 more from Kofi's wallet"</em>.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* STEP 4 */}
          <div className="journey-step">
            <div className="step-indicator">4</div>
            <div className="split-layout">
              <div className="side-panel">
                <span className="panel-label">The Savings Deduction</span>
                <div className="card card-amber">
                  <p className="fw-600 text-navy mb-8">MTN deducts the round-up</p>
                  <p className="text-sm">
                    MTN deducts GHS 0.70 from Kofi's MoMo wallet. This sits in a special 
                    <strong> MTN KoboSave holding account</strong>.
                  </p>
                </div>
              </div>
              <div className="side-panel">
                <span className="panel-label">Fund Protection</span>
                <div className="card card-off">
                  <p className="text-xs fw-700 mb-4 text-muted">LEGAL SECURITY</p>
                  <p className="text-sm">
                    KoboSave does NOT receive the money. This is a <strong>BRAND NEW transaction</strong>, 
                    completely separate from the GHS 12.30 payment.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* STEP 5 */}
          <div className="journey-step">
            <div className="step-indicator">5</div>
            <div className="split-layout">
              <div className="side-panel">
                <span className="panel-label">Kofi's Final View</span>
                <div className="flex flex-col gap-12">
                  {/* SMS BUBBLE */}
                  <div className="side-panel">
                    <span className="text-xs text-muted">MTN MoMo Notification</span>
                    <div className="bubble bubble-sms">
                      Payment sent: GHS 12.30 to Chop Bar ✅
                      <br />
                      KoboSave saved: GHS 0.70 💰
                    </div>
                  </div>
                  {/* PUSH BUBBLE */}
                  <div className="side-panel">
                    <span className="text-xs text-muted">KoboSave App Notification</span>
                    <div className="bubble bubble-push">
                      <div className="push-icon">K</div>
                      <div className="push-content">
                        <p>Savings recorded!</p>
                        <span className="text-xs text-muted">You just saved GHS 0.70 from your chop bar purchase.</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="side-panel">
                <span className="panel-label">Ledger Update</span>
                <div className="balance-card" style={{ background: 'var(--navy)', color: '#fff' }}>
                  <p className="text-xs fw-600 mb-8" style={{ color: 'rgba(255,255,255,0.4)' }}>KOBOSAVE DB (POSTGRESQL)</p>
                  <div className="balance-item" style={{ borderColor: 'rgba(255,255,255,0.1)' }}>
                    <span className="text-xs">Starting Balance</span>
                    <span className="font-mono">GHS 200.00</span>
                  </div>
                  <div className="balance-item" style={{ borderColor: 'rgba(255,255,255,0.1)' }}>
                    <span className="text-xs">After Food Payment</span>
                    <span className="font-mono">GHS 187.70</span>
                  </div>
                  <div className="balance-item" style={{ border: 'none' }}>
                    <span className="text-xs text-teal fw-700">After Round-up</span>
                    <span className="font-mono text-teal fw-700">GHS 187.00</span>
                  </div>
                  <div className="divider" style={{ borderColor: 'rgba(255,255,255,0.1)', margin: '12px 0' }}></div>
                  <p className="text-xs" style={{ color: 'rgba(255,255,255,0.5)' }}>
                    Total Savings: <span className="text-white fw-700">GHS 47.30</span>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="callout callout-teal mt-32">
          <div className="callout-icon">✓</div>
          <div>
            <p className="fw-700 text-navy mb-4">Net effect on Kofi:</p>
            <p className="text-sm">
              Paid for food → GHS 12.30 gone | Saved → GHS 0.70 gone | <strong>Total deducted → GHS 13.00 gone</strong>
            </p>
            <p className="text-xs text-muted mt-8">
              KoboSave never touches the original GHS 12.30 payment. It only creates a second small deduction.
            </p>
          </div>
        </div>
      </div>

      <div className="section">
        <div className="section-label">Phase 2: Accessing Funds</div>
        <div className="section-title">2. When Kofi Wants to Withdraw</div>
        
        <div className="grid grid-2 mt-24">
          <div className="card">
            <h4 className="text-xs text-blue mb-8">STEP A: KOFI</h4>
            <p className="text-sm">Kofi opens KoboSave app and taps <strong>"Withdraw my savings"</strong>.</p>
          </div>
          <div className="card">
            <h4 className="text-xs text-blue mb-8">STEP B: KOBOSAVE</h4>
            <p className="text-sm">KoboSave tells MTN: <strong>"Send GHS 50.00 back to Kofi's MoMo wallet"</strong>.</p>
          </div>
          <div className="card card-off">
            <h4 className="text-xs text-muted mb-8">STEP C: MTN</h4>
            <p className="text-sm">MTN moves money from the holding account back into Kofi's personal MoMo wallet.</p>
          </div>
          <div className="card card-off">
            <h4 className="text-xs text-muted mb-8">STEP D: RECORDS</h4>
            <p className="text-sm">KoboSave updates its records: <strong>"Kofi's savings balance is now GHS 0.00"</strong>.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default KofiJourney;

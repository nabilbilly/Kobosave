import React from 'react';

const Architecture = () => {
  return (
    <div className="page" id="page-architecture" style={{ display: 'block' }}>
      <div className="hero-panel">
        <div className="hero-tag">Developer reference · System design</div>
        <h1>
          KoboSave
          <br />
          <em>technical architecture</em>
        </h1>
        <p>
          Event-driven, asynchronous, idempotent, replay-safe. Built for 100,000+ users from day one. Every component,
          every data flow, every decision explained.
        </p>
      </div>

      <div className="section">
        <div className="section-label">Architecture overview</div>
        <div className="section-title">Seven layers — one cohesive system</div>
        <div className="mt-16">
          <div className="arch-layer">
            <div className="arch-layer-label">Layer 1 — User (client)</div>
            <div className="arch-boxes">
              <div className="arch-box ab-blue">
                React Native (iOS)<small>TypeScript · Expo</small>
              </div>
              <div className="arch-box ab-blue">
                React Native (Android)<small>TypeScript · Expo</small>
              </div>
              <div className="arch-box ab-teal">
                Next.js Web App<small>TypeScript · SSR</small>
              </div>
              <div className="arch-box ab-amber">
                USSD *code*1#<small>Any phone · No data</small>
              </div>
              <div className="arch-box ab-gray">
                Offline / SMS<small>Local queue · Sync</small>
              </div>
            </div>
          </div>
          <div className="arch-layer">
            <div className="arch-layer-label">Layer 2 — API gateway + auth</div>
            <div className="arch-boxes">
              <div className="arch-box ab-navy">
                Kong / AWS API Gateway<small>Rate limiting · Routing</small>
              </div>
              <div className="arch-box ab-navy">
                JWT Auth (NestJS)<small>15min access · 7day refresh</small>
              </div>
              <div className="arch-box ab-navy">
                OTP Service<small>Africa's Talking SMS</small>
              </div>
              <div className="arch-box ab-navy">
                HMAC Webhook Validator<small>SHA-256 signature check</small>
              </div>
            </div>
          </div>
          <div className="arch-layer">
            <div className="arch-layer-label">Layer 3 — NestJS core backend (TypeScript)</div>
            <div className="arch-boxes">
              <div className="arch-box ab-blue">
                Auth Service<small>Register · OTP · JWT</small>
              </div>
              <div className="arch-box ab-blue">
                Webhook Listener<small>Validate · Enqueue</small>
              </div>
              <div className="arch-box ab-blue">
                Savings Engine<small>Round-up · Safeguards</small>
              </div>
              <div className="arch-box ab-blue">
                Wallet Service<small>Balance · Withdraw</small>
              </div>
              <div className="arch-box ab-blue">
                Ledger Service<small>Append-only entries</small>
              </div>
              <div className="arch-box ab-blue">
                Notification Service<small>Push · SMS · async</small>
              </div>
              <div className="arch-box ab-blue">
                Reconciliation Job<small>Nightly · PagerDuty</small>
              </div>
              <div className="arch-box ab-blue">
                USSD Handler<small>Session state tree</small>
              </div>
            </div>
          </div>
          <div className="arch-layer">
            <div className="arch-layer-label">Layer 4 — Queue + async processing</div>
            <div className="arch-boxes">
              <div className="arch-box ab-amber">
                Redis Streams<small>Pub/sub · Cache · Rate limit</small>
              </div>
              <div className="arch-box ab-amber">
                BullMQ Workers<small>Dequeue · Retry · DLQ</small>
              </div>
              <div className="arch-box ab-amber">
                Kafka (Phase 2)<small>High-throughput events</small>
              </div>
              <div className="arch-box ab-amber">
                Dead-Letter Queue<small>Failed events · Manual review</small>
              </div>
            </div>
          </div>
          <div className="arch-layer">
            <div className="arch-layer-label">Layer 5 — Data persistence</div>
            <div className="arch-boxes">
              <div className="arch-box ab-navy">
                PostgreSQL<small>ACID · Ledger · Users</small>
              </div>
              <div className="arch-box ab-navy">
                SQLAlchemy / TypeORM<small>ORM + migrations</small>
              </div>
              <div className="arch-box ab-navy">
                Alembic Migrations<small>Schema versioning</small>
              </div>
              <div className="arch-box ab-gray">
                SQLite (mobile offline)<small>Local encrypted queue</small>
              </div>
            </div>
          </div>
          <div className="arch-layer">
            <div className="arch-layer-label">Layer 6 — MoMo provider integration</div>
            <div className="arch-boxes">
              <div className="arch-box ab-amber">
                MoMo Adapter (NestJS)<small>SDK wrappers per provider</small>
              </div>
              <div className="arch-box ab-amber">
                Webhook API (inbound)<small>MTN/Vodafone/AirtelTigo → KoboSave</small>
              </div>
              <div className="arch-box ab-amber">
                Debit API (outbound)<small>KoboSave → provider deduction</small>
              </div>
              <div className="arch-box ab-amber">
                KoboSave Holding Wallet<small>Pooled account at provider</small>
              </div>
            </div>
          </div>
          <div className="arch-layer">
            <div className="arch-layer-label">Layer 7 — Infrastructure + observability</div>
            <div className="arch-boxes">
              <div className="arch-box ab-gray">
                Docker + Kubernetes (GKE)<small>Multi-zone · Auto-scaling</small>
              </div>
              <div className="arch-box ab-gray">
                GitHub Actions CI/CD<small>Lint → Test → Build → Deploy</small>
              </div>
              <div className="arch-box ab-gray">
                Sentry<small>Error tracking · Alerts</small>
              </div>
              <div className="arch-box ab-gray">
                Grafana + Prometheus<small>Metrics · Dashboards</small>
              </div>
              <div className="arch-box ab-gray">
                OpenTelemetry + Jaeger<small>Distributed tracing</small>
              </div>
              <div className="arch-box ab-gray">
                Cloudflare WAF<small>DDoS · Bot protection</small>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="section">
        <div className="section-label">Database schema — core tables</div>
        <div className="section-title">Four tables power the entire savings engine</div>
        <div className="table-wrap mt-16">
          <table>
            <thead>
              <tr>
                <th>Table</th>
                <th>Column</th>
                <th>Type</th>
                <th>Purpose</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td rowSpan="8" className="fw-600">
                  users
                </td>
                <td className="td-code">id</td>
                <td className="td-muted">UUID PK</td>
                <td className="td-muted">Primary key</td>
              </tr>
              <tr>
                <td className="td-code">phone_number</td>
                <td className="td-muted">VARCHAR UNIQUE</td>
                <td className="td-muted">E.164 format, indexed</td>
              </tr>
              <tr>
                <td className="td-code">momo_wallet_ref</td>
                <td className="td-muted">VARCHAR ENCRYPTED</td>
                <td className="td-muted">Tokenised ref — never raw MSISDN</td>
              </tr>
              <tr>
                <td className="td-code">round_up_rule</td>
                <td className="td-muted">SMALLINT DEFAULT 1</td>
                <td className="td-muted">Nearest GHS 1, 5, or 10</td>
              </tr>
              <tr>
                <td className="td-code">daily_cap_ghs</td>
                <td className="td-muted">NUMERIC(10,2)</td>
                <td className="td-muted">Maximum savings per day</td>
              </tr>
              <tr>
                <td className="td-code">is_active</td>
                <td className="td-muted">BOOLEAN DEFAULT true</td>
                <td className="td-muted">Account active flag</td>
              </tr>
              <tr>
                <td className="td-code">provider</td>
                <td className="td-muted">ENUM</td>
                <td className="td-muted">MTN / Vodafone / AirtelTigo</td>
              </tr>
              <tr>
                <td className="td-code">created_at</td>
                <td className="td-muted">TIMESTAMPTZ</td>
                <td className="td-muted">UTC creation timestamp</td>
              </tr>
              <tr>
                <td rowSpan="4" className="fw-600">
                  wallets
                </td>
                <td className="td-code">id</td>
                <td className="td-muted">UUID PK</td>
                <td className="td-muted">Primary key</td>
              </tr>
              <tr>
                <td className="td-code">user_id</td>
                <td className="td-muted">UUID FK → users</td>
                <td className="td-muted">One wallet per user</td>
              </tr>
              <tr>
                <td className="td-code">balance_ghs</td>
                <td className="td-muted">NUMERIC(14,2)</td>
                <td className="td-muted">Current balance — never negative</td>
              </tr>
              <tr>
                <td className="td-code">total_saved_ghs</td>
                <td className="td-muted">NUMERIC(14,2)</td>
                <td className="td-muted">Cumulative all-time savings</td>
              </tr>
              <tr>
                <td rowSpan="6" className="fw-600">
                  transaction_events
                </td>
                <td className="td-code">provider_txn_id</td>
                <td className="td-muted">VARCHAR UNIQUE</td>
                <td className="td-muted">Idempotency key — duplicates ignored</td>
              </tr>
              <tr>
                <td className="td-code">amount_ghs</td>
                <td className="td-muted">NUMERIC(14,2)</td>
                <td className="td-muted">Original transaction amount</td>
              </tr>
              <tr>
                <td className="td-code">direction</td>
                <td className="td-muted">ENUM(outgoing,incoming)</td>
                <td className="td-muted">Only outgoing triggers savings</td>
              </tr>
              <tr>
                <td className="td-code">status</td>
                <td className="td-muted">ENUM</td>
                <td className="td-muted">pending/processed/skipped/failed/reversed</td>
              </tr>
              <tr>
                <td className="td-code">raw_payload</td>
                <td className="td-muted">JSONB</td>
                <td className="td-muted">Full provider payload for audit/replay</td>
              </tr>
              <tr>
                <td className="td-code">processed_at</td>
                <td className="td-muted">TIMESTAMPTZ NULLABLE</td>
                <td className="td-muted">Engine completion time</td>
              </tr>
              <tr>
                <td rowSpan="5" className="fw-600">
                  savings_entries
                </td>
                <td className="td-code">id</td>
                <td className="td-muted">UUID PK</td>
                <td className="td-muted">Ledger entry ID</td>
              </tr>
              <tr>
                <td className="td-code">event_id</td>
                <td className="td-muted">UUID FK → txn_events</td>
                <td className="td-muted">Source MoMo event</td>
              </tr>
              <tr>
                <td className="td-code">savings_amount_ghs</td>
                <td className="td-muted">NUMERIC(14,2)</td>
                <td className="td-muted">Amount deducted — the round-up</td>
              </tr>
              <tr>
                <td className="td-code">entry_type</td>
                <td className="td-muted">ENUM(credit,reversal)</td>
                <td className="td-muted">Reversal creates NEW row, never edits</td>
              </tr>
              <tr>
                <td className="td-code">momo_debit_ref</td>
                <td className="td-muted">VARCHAR</td>
                <td className="td-muted">Provider debit confirmation reference</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <div className="section">
        <div className="section-label">Error handling strategy</div>
        <div className="section-title">Fail-safe by design</div>
        <div className="table-wrap mt-16">
          <table>
            <thead>
              <tr>
                <th>Failure scenario</th>
                <th>Strategy</th>
                <th>Detail</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="fw-600">MoMo webhook delivery fails</td>
                <td>
                  <span className="badge badge-blue">Provider retry</span>
                </td>
                <td className="td-muted">
                  Provider retries up to 3×. Idempotency key prevents duplicate processing.
                </td>
              </tr>
              <tr>
                <td className="fw-600">Savings engine crash mid-process</td>
                <td>
                  <span className="badge badge-blue">Queue re-delivery</span>
                </td>
                <td className="td-muted">
                  BullMQ re-delivers unacknowledged job after timeout. Idempotency prevents double debit.
                </td>
              </tr>
              <tr>
                <td className="fw-600">MoMo debit API failure</td>
                <td>
                  <span className="badge badge-amber">Exponential backoff</span>
                </td>
                <td className="td-muted">
                  Retry 3× at 5s, 30s, 120s. On final failure → dead-letter queue for manual review.
                </td>
              </tr>
              <tr>
                <td className="fw-600">Insufficient MoMo balance</td>
                <td>
                  <span className="badge badge-navy">Skip with log</span>
                </td>
                <td className="td-muted">Mark event skipped. No retry. Optionally notify user.</td>
              </tr>
              <tr>
                <td className="fw-600">Notification delivery fails</td>
                <td>
                  <span className="badge badge-teal">Non-critical retry</span>
                </td>
                <td className="td-muted">
                  Retry 2×. Failure does NOT affect savings record — notifications are fire-and-forget.
                </td>
              </tr>
              <tr>
                <td className="fw-600">Database write failure</td>
                <td>
                  <span className="badge badge-red">Circuit breaker</span>
                </td>
                <td className="td-muted">
                  Circuit breaker opens after 5 consecutive failures. Queue pauses to prevent data loss.
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Architecture;

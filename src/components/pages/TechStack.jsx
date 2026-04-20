import React from 'react';

const TechStack = () => {
  return (
    <div className="page" id="page-stack" style={{ display: 'block' }}>
      <div className="hero-panel">
        <div className="hero-tag">Engineering team reference</div>
        <h1>
          The KoboSave
          <br />
          <em>technology stack</em>
        </h1>
        <p>
          Every technology decision is deliberate, production-grade, and chosen for long-term FinTech scale. TypeScript
          end-to-end. PostgreSQL for financial integrity. NestJS for structured, maintainable backend code.
        </p>
      </div>

      <div className="section">
        <div className="section-label">Full stack breakdown</div>
        <div className="section-title">Why each technology was chosen</div>
        <div className="table-wrap mt-16">
          <table>
            <thead>
              <tr>
                <th>Layer</th>
                <th>Technology</th>
                <th>Why KoboSave chose it</th>
                <th>Alternative considered</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="fw-600">Mobile (iOS + Android)</td>
                <td>
                  <span className="td-code">React Native (TypeScript)</span>
                </td>
                <td className="td-muted">
                  Single codebase, two stores, large talent pool in Ghana, shared TypeScript types with backend
                </td>
                <td className="td-muted">Flutter (different language), native (two codebases)</td>
              </tr>
              <tr>
                <td className="fw-600">Web frontend</td>
                <td>
                  <span className="td-code">Next.js (TypeScript)</span>
                </td>
                <td className="td-muted">
                  SSR for SEO, shares backend API with mobile, same language as entire stack
                </td>
                <td className="td-muted">Vite + React (no SSR)</td>
              </tr>
              <tr>
                <td className="fw-600">Backend API</td>
                <td>
                  <span className="td-code">NestJS (TypeScript)</span>
                </td>
                <td className="td-muted">
                  Opinionated structure prevents chaos at scale, enterprise-grade DI, guards, interceptors, pipes built
                  in
                </td>
                <td className="td-muted">FastAPI (Python) — good but different language from frontend</td>
              </tr>
              <tr>
                <td className="fw-600">Database</td>
                <td>
                  <span className="td-code">PostgreSQL</span>
                </td>
                <td className="td-muted">
                  ACID compliance non-negotiable for financial ledger, append-only tables, row-level security
                </td>
                <td className="td-muted">MySQL (weaker JSONB), MongoDB (not ACID)</td>
              </tr>
              <tr>
                <td className="fw-600">Queue / cache</td>
                <td>
                  <span className="td-code">Redis + BullMQ</span>
                </td>
                <td className="td-muted">
                  Battle-tested in payment systems, BullMQ has built-in retry + DLQ, Redis handles idempotency cache too
                </td>
                <td className="td-muted">RabbitMQ (less TypeScript native)</td>
              </tr>
              <tr>
                <td className="fw-600">High-throughput events</td>
                <td>
                  <span className="td-code">Apache Kafka (Phase 2)</span>
                </td>
                <td className="td-muted">
                  Millions of webhook events per day at scale, replay capability for audit, Bank of Ghana reporting
                  streams
                </td>
                <td className="td-muted">Redis Streams (good for Phase 1)</td>
              </tr>
              <tr>
                <td className="fw-600">API gateway</td>
                <td>
                  <span className="td-code">Kong / AWS API Gateway</span>
                </td>
                <td className="td-muted">
                  Rate limiting per MoMo provider out of box, auth at gateway level, traffic analytics, easy versioning
                </td>
                <td className="td-muted">Nginx (manual config, no analytics)</td>
              </tr>
              <tr>
                <td className="fw-600">OTP / SMS</td>
                <td>
                  <span className="td-code">Africa's Talking</span>
                </td>
                <td className="td-muted">
                  Ghanaian network coverage, local support, competitive pricing, USSD + SMS in one SDK
                </td>
                <td className="td-muted">Twilio (expensive for GH, less local coverage)</td>
              </tr>
              <tr>
                <td className="fw-600">Infrastructure</td>
                <td>
                  <span className="td-code">Docker + Kubernetes (GKE)</span>
                </td>
                <td className="td-muted">
                  Auto-scaling for transaction spikes, multi-zone for 99.9% uptime, rolling deployments with instant
                  rollback
                </td>
                <td className="td-muted">AWS ECS (viable alternative)</td>
              </tr>
              <tr>
                <td className="fw-600">Security</td>
                <td>
                  <span className="td-code">AES-256 + TLS 1.3 + HMAC</span>
                </td>
                <td className="td-muted">
                  AES-256 for wallet refs at rest, TLS 1.3 enforced everywhere, HMAC-SHA256 on all webhook signatures
                </td>
                <td className="td-muted">No viable alternative — these are industry minimum</td>
              </tr>
              <tr>
                <td className="fw-600">Monitoring</td>
                <td>
                  <span className="td-code">Sentry + Grafana + OpenTelemetry</span>
                </td>
                <td className="td-muted">
                  Sentry catches exceptions, Grafana shows queue depth + debit rates, OpenTelemetry traces
                  cross-service flows
                </td>
                <td className="td-muted">Datadog (expensive at scale)</td>
              </tr>
              <tr>
                <td className="fw-600">CI/CD</td>
                <td>
                  <span className="td-code">GitHub Actions</span>
                </td>
                <td className="td-muted">
                  Lint → unit tests → integration tests → Docker build → push → deploy. Staging on every merge,
                  production on tag.
                </td>
                <td className="td-muted">GitLab CI (viable, team uses GitHub)</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <div className="section">
        <div className="section-label">TypeScript advantage</div>
        <div className="section-title">One language across the entire stack</div>
        <div className="callout callout-blue">
          <div className="callout-icon">⚡</div>
          <p>
            <strong>TypeScript end-to-end is KoboSave's biggest technical advantage.</strong> React Native (mobile) +
            Next.js (web) + NestJS (backend) all share the same TypeScript types. A payment object defined once works
            across mobile, web, and server. Financial calculation errors are caught at compile time — not in production
            when a user's money is missing.
          </p>
        </div>
        <div className="grid grid-3 mt-16">
          <div className="card">
            <h3>Shared types</h3>
            <p className="mt-8">
              Define <code>PaymentEvent</code>, <code>RoundUpResult</code>, <code>WalletBalance</code> once in a shared
              types package. Mobile and backend always agree on the shape of every object.
            </p>
          </div>
          <div className="card">
            <h3>Compile-time safety</h3>
            <p className="mt-8">
              TypeScript catches <code>amount.toFixed(2)</code> called on a string before it ever reaches production. In
              FinTech, type errors in money calculations are catastrophic.
            </p>
          </div>
          <div className="card">
            <h3>One language to hire</h3>
            <p className="mt-8">
              A JavaScript/TypeScript engineer in Ghana can contribute to React Native mobile AND NestJS backend. Faster
              hiring, cheaper onboarding, shared context between frontend and backend teams.
            </p>
          </div>
        </div>
      </div>

      <div className="section">
        <div className="section-label">NestJS savings engine — TypeScript</div>
        <div className="section-title">Real production code structure</div>
        <div className="code-block mt-16">
          <span className="cm">// savings-engine.service.ts — NestJS savings engine</span>
          <br />
          <span className="kw">import</span> {'{'} <span className="fn">Injectable</span> {'}'} <span className="kw">from</span>{' '}
          <span className="str">'@nestjs/common'</span>;<br />
          <span className="kw">import</span> {'{'} <span className="fn">InjectRepository</span> {'}'}{' '}
          <span className="kw">from</span> <span className="str">'@nestjs/typeorm'</span>;<br />
          <span className="kw">import</span> {'{'} <span className="prop">Repository</span> {'}'} <span className="kw">from</span>{' '}
          <span className="str">'typeorm'</span>;<br />
          <br />
          <span className="kw">interface</span> <span className="fn">TransactionEvent</span> {'{'}<br />
          &nbsp;&nbsp;<span className="prop">txn_id</span>: <span className="str">string</span>;<br />
          &nbsp;&nbsp;<span className="prop">phone_number</span>: <span className="str">string</span>;<br />
          &nbsp;&nbsp;<span className="prop">amount</span>: <span className="str">number</span>;<br />
          &nbsp;&nbsp;<span className="prop">direction</span>: <span className="str">'outgoing' | 'incoming'</span>;<br />
          &nbsp;&nbsp;<span className="prop">status</span>: <span className="str">'successful' | 'pending' | 'failed'</span>;<br />
          &nbsp;&nbsp;<span className="prop">provider</span>: <span className="str">'MTN' | 'Vodafone' | 'AirtelTigo'</span>;<br />
          {'}'}<br />
          <br />
          <span className="kw">type</span> <span className="fn">RoundUpRule</span> = <span className="num">1</span> |{' '}
          <span className="num">5</span> | <span className="num">10</span>;<br />
          <br />
          <span className="fn">@Injectable</span>()
          <br />
          <span className="kw">export class</span> <span className="fn">SavingsEngineService</span> {'{'}<br />
          &nbsp;&nbsp;<span className="kw">constructor</span>(<br />
          &nbsp;&nbsp;&nbsp;&nbsp;<span className="fn">@InjectRepository</span>(<span className="prop">User</span>){' '}
          <span className="kw">private</span> <span className="prop">userRepo</span>: <span className="fn">Repository</span>&lt;
          <span className="prop">User</span>&gt;,<br />
          &nbsp;&nbsp;&nbsp;&nbsp;<span className="fn">@InjectRepository</span>(<span className="prop">Wallet</span>){' '}
          <span className="kw">private</span> <span className="prop">walletRepo</span>: <span className="fn">Repository</span>&lt;
          <span className="prop">Wallet</span>&gt;,<br />
          &nbsp;&nbsp;&nbsp;&nbsp;<span className="kw">private</span> <span className="prop">momoAdapter</span>:{' '}
          <span className="fn">MoMoAdapterService</span>,<br />
          &nbsp;&nbsp;&nbsp;&nbsp;<span className="kw">private</span> <span className="prop">ledger</span>:{' '}
          <span className="fn">LedgerService</span>,<br />
          &nbsp;&nbsp;) {'{}'}<br />
          <br />
          &nbsp;&nbsp;<span className="kw">async</span> <span className="fn">processEvent</span>(
          <span className="prop">event</span>: <span className="fn">TransactionEvent</span>): <span className="fn">Promise</span>&lt;
          <span className="str">void</span>&gt; {'{'}<br />
          &nbsp;&nbsp;&nbsp;&nbsp;<span className="cm">// Step 1: Run all safeguard checks</span>
          <br />
          &nbsp;&nbsp;&nbsp;&nbsp;<span className="kw">const</span> <span className="prop">check</span> ={' '}
          <span className="kw">await this</span>.<span className="fn">runSafeguards</span>(<span className="prop">event</span>);<br />
          &nbsp;&nbsp;&nbsp;&nbsp;<span className="kw">if</span> (!<span className="prop">check</span>.<span className="prop">pass</span>) {'{'}<br />
          &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span className="kw">await this</span>.<span className="fn">markSkipped</span>(
          <span className="prop">event</span>.<span className="prop">txn_id</span>, <span className="prop">check</span>.<span className="prop">reason</span>);<br />
          &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span className="kw">return</span>;<br />
          &nbsp;&nbsp;&nbsp;&nbsp;{'}'}<br />
          <br />
          &nbsp;&nbsp;&nbsp;&nbsp;<span className="cm">// Step 2: Calculate round-up</span>
          <br />
          &nbsp;&nbsp;&nbsp;&nbsp;<span className="kw">const</span> <span className="prop">user</span> ={' '}
          <span className="kw">await this</span>.<span className="prop">userRepo</span>.<span className="fn">findOne</span>({'{'}{' '}
          <span className="prop">where</span>: {'{'} <span className="prop">phone_number</span>: <span className="prop">event</span>.
          <span className="prop">phone_number</span> {'}'} {'}'});<br />
          &nbsp;&nbsp;&nbsp;&nbsp;<span className="kw">const</span> <span className="prop">savings</span> ={' '}
          <span className="kw">this</span>.<span className="fn">calculateRoundUp</span>(<span className="prop">event</span>.
          <span className="prop">amount</span>, <span className="prop">user</span>.<span className="prop">round_up_rule</span>);<br />
          &nbsp;&nbsp;&nbsp;&nbsp;<span className="kw">if</span> (<span className="prop">savings</span> === <span className="num">0</span>){' '}
          {'{'} <span className="kw">await this</span>.<span className="fn">markSkipped</span>(<span className="prop">event</span>.
          <span className="prop">txn_id</span>, <span className="str">'CLEAN_AMOUNT'</span>); <span className="kw">return</span>; {'}'}<br />
          <br />
          &nbsp;&nbsp;&nbsp;&nbsp;<span className="cm">// Step 3: Instruct MoMo debit (second transaction)</span>
          <br />
          &nbsp;&nbsp;&nbsp;&nbsp;<span className="kw">const</span> <span className="prop">debitRef</span> ={' '}
          <span className="kw">await this</span>.<span className="prop">momoAdapter</span>.<span className="fn">debit</span>({'{'}
          <br />
          &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span className="prop">from</span>: <span className="prop">user</span>.
          <span className="prop">momo_wallet_ref</span>, <span className="prop">amount</span>: <span className="prop">savings</span>,<br />
          &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span className="prop">to</span>: <span className="str">'KOBOSAVE_HOLDING'</span>,{' '}
          <span className="prop">idempotencyKey</span>: <span className="prop">event</span>.<span className="prop">txn_id</span>
          <br />
          &nbsp;&nbsp;&nbsp;&nbsp;{'}'});<br />
          <br />
          &nbsp;&nbsp;&nbsp;&nbsp;<span className="cm">// Step 4: Update wallet + write ledger entry</span>
          <br />
          &nbsp;&nbsp;&nbsp;&nbsp;<span className="kw">await this</span>.<span className="prop">walletRepo</span>.<span className="fn">increment</span>(
          {'{'} <span className="prop">user_id</span>: <span className="prop">user</span>.<span className="prop">id</span> {'}'},
          <span className="str">'balance_ghs'</span>, <span className="prop">savings</span>);<br />
          &nbsp;&nbsp;&nbsp;&nbsp;<span className="kw">await this</span>.<span className="prop">ledger</span>.<span className="fn">append</span>({'{'}{' '}
          <span className="prop">user_id</span>: <span className="prop">user</span>.<span className="prop">id</span>, <span className="prop">savings_amount_ghs</span>
          : <span className="prop">savings</span>, <span className="prop">momo_debit_ref</span>: <span className="prop">debitRef</span>, <span className="prop">
          entry_type</span>: <span className="str">'credit'</span> {'}'});<br />
          &nbsp;&nbsp;{'}'}<br />
          <br />
          &nbsp;&nbsp;<span className="kw">private</span> <span className="fn">calculateRoundUp</span>(<span className="prop">amount</span>
          : <span className="str">number</span>, <span className="prop">rule</span>: <span className="fn">RoundUpRule</span>): <span className="str">number</span> {'{'}<br />
          &nbsp;&nbsp;&nbsp;&nbsp;<span className="kw">const</span> <span className="prop">rounded</span> = <span className="fn">Math</span>.
          <span className="fn">ceil</span>(<span className="prop">amount</span> / <span className="prop">rule</span>) * <span className="prop">rule</span>;<br />
          &nbsp;&nbsp;&nbsp;&nbsp;<span className="kw">return</span> <span className="fn">parseFloat</span>((<span className="prop">rounded</span> -{' '}
          <span className="prop">amount</span>).<span className="fn">toFixed</span>(<span className="num">2</span>));<br />
          &nbsp;&nbsp;{'}'}<br />
          {'}'}
        </div>
      </div>
    </div>
  );
};

export default TechStack;

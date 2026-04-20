import React, { useState } from 'react';

const Support = () => {
  const [openFaq, setOpenFaq] = useState(null);

  const toggleFaq = (index) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  const faqs = [
    {
      q: 'How does KoboSave deduct my round-up?',
      a: 'When you make a MoMo payment, KoboSave receives a notification from your network. It then instructs your provider to deduct the small round-up amount (e.g. GHS 0.70) as a separate second transaction into your KoboSave savings account. Both deductions appear on your MoMo statement.',
    },
    {
      q: 'Where exactly is my money held?',
      a: "Your savings are held in a KoboSave holding account managed by your MoMo provider (MTN, Vodafone, or AirtelTigo). KoboSave tracks your exact balance in our secure database. Your money is always under your MoMo provider's regulatory framework — it never leaves their system.",
    },
    {
      q: 'Can I withdraw at any time?',
      a: 'Yes. You can withdraw your full savings balance back to your MoMo wallet at any time through the app, web, or USSD. Withdrawals are processed instantly. Free withdrawals are included in your plan. Additional withdrawals cost GHS 1.00 each.',
    },
    {
      q: "What if I don't have a smartphone?",
      a: 'KoboSave works on any phone. Dial *code*1# from any mobile phone on any Ghanaian network to register and manage your savings entirely via USSD. You can also text commands to check your balance or request a withdrawal — no internet or smartphone required.',
    },
    {
      q: 'What if KoboSave takes money in error?',
      a: 'Contact our support team immediately via any channel. We will review your transaction_events record and savings_entries ledger within 4 hours. If an error is confirmed, the amount is returned to your MoMo wallet within 24 hours. Every deduction is logged with full audit trail so we can trace any transaction to the last pesewa.',
    },
    {
      q: 'What happens if a transaction is reversed?',
      a: 'If your MoMo provider reverses a transaction, KoboSave automatically reverses the associated round-up and returns the amount to your MoMo wallet. This happens automatically and you will be notified by push notification and SMS.',
    },
    {
      q: 'Is KoboSave regulated?',
      a: 'KoboSave operates in partnership with Bank of Ghana licensed MoMo providers. All transactions are encrypted, audited, and compliant with Ghanaian financial regulations. We are actively working towards our own Bank of Ghana PSP licence for Phase 2.',
    },
  ];

  return (
    <div className="page" id="page-support" style={{ display: 'block' }}>
      <div className="hero-panel">
        <div className="hero-tag">Customer operations</div>
        <h1>
          Support that works
          <br />
          <em>for every user</em>
        </h1>
        <p>
          Multichannel support covering every access point KoboSave serves. Real people, fast response, across six
          contact channels — 8am to 8pm, every day.
        </p>
      </div>

      <div className="section">
        <div className="section-label">Six contact channels</div>
        <div className="section-title">Meet users where they are</div>
        <div className="support-grid">
          <div className="support-card">
            <h4>Live chat (in-app + web)</h4>
            <p>
              Chat with a support agent directly in the app or on kobosave.com. Integrated into every page. Average
              response under 2 minutes.
            </p>
            <span className="support-tag">Mon–Sat 8am–8pm · 2 min avg</span>
          </div>
          <div className="support-card">
            <h4>WhatsApp support</h4>
            <p>
              Message +233 XX XXX XXXX. Send screenshots, describe issues, share transaction IDs. Familiar channel for
              most Ghanaian users.
            </p>
            <span className="support-tag">Daily 8am–8pm</span>
          </div>
          <div className="support-card">
            <h4>Email support</h4>
            <p>
              support@kobosave.com — for detailed queries, account issues, complaints, and document requests. Full audit
              trail of every interaction.
            </p>
            <span className="support-tag">Reply within 24 hours</span>
          </div>
          <div className="support-card">
            <h4>Phone / IVR</h4>
            <p>
              0800-KBO-SAVE (toll-free). IVR: 1 for savings, 2 for withdrawals, 3 for account, 0 for live agent. Critical
              for USSD-only users who need help.
            </p>
            <span className="support-tag">IVR 24/7 · Agents 8am–6pm</span>
          </div>
          <div className="support-card">
            <h4>USSD self-service (*713*9#)</h4>
            <p>
              Dial *713*9# from any phone. Check balance, report issues, request withdrawal, update settings — no
              internet, no smartphone needed.
            </p>
            <span className="support-tag">Always available</span>
          </div>
          <div className="support-card">
            <h4>In-app help centre</h4>
            <p>
              Tap the help icon in the KoboSave app. Browse FAQs, watch tutorials, start live chat, or report a
              transaction issue without leaving the app.
            </p>
            <span className="support-tag">Always available</span>
          </div>
        </div>
      </div>

      <div className="section">
        <div className="section-label">Customer service operations</div>
        <div className="section-title">How the support team runs</div>
        <div className="grid grid-2 mt-16">
          <div className="card">
            <h3>Ticketing system</h3>
            <p className="mt-8">
              All channels feed into a central ticketing system (Freshdesk or Zendesk). Every support interaction is
              logged, assigned, tracked, and resolved with full audit trail. Financial complaints are escalated to a
              dedicated financial disputes queue.
            </p>
          </div>
          <div className="card">
            <h3>Escalation policy</h3>
            <p className="mt-8">
              Level 1: Agent resolves common queries (balance, withdrawal, settings). Level 2: Senior agent handles
              disputes and account issues. Level 3: Finance team handles missing money, reconciliation queries. Level 4:
              Management for regulatory complaints.
            </p>
          </div>
          <div className="card">
            <h3>Financial disputes</h3>
            <p className="mt-8">
              Any complaint involving a missing deduction, failed withdrawal, or incorrect balance is treated as a P1
              financial incident. The finance team reviews transaction_events and savings_entries directly in the admin
              dashboard within 4 hours.
            </p>
          </div>
          <div className="card">
            <h3>SLA targets</h3>
            <p className="mt-8">
              Live chat: 2 minutes. WhatsApp: 30 minutes. Email: 24 hours. Financial disputes: 4 hours investigation, 24
              hours resolution. Escalations to management: 48 hours maximum.
            </p>
          </div>
        </div>
      </div>

      <div className="section">
        <div className="section-label">Common questions</div>
        <div className="section-title">Frequently asked questions</div>
        <div className="faq mt-16">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className={`faq-item ${openFaq === index ? 'open' : ''}`}
              onClick={() => toggleFaq(index)}
            >
              <div className="faq-q">{faq.q}</div>
              <div className="faq-a">{faq.a}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Support;

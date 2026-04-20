import React from 'react';

const Contact = () => {
  return (
    <div className="page" id="page-contact" style={{ display: 'block' }}>
      <div className="hero-panel">
        <div className="hero-tag">Get in touch</div>
        <h1>
          We would love
          <br />
          <em>to hear from you</em>
        </h1>
        <p>Partners, investors, press, developers, or users — every message gets a real reply from a real person.</p>
      </div>

      <div className="section">
        <div className="two-col">
          <div>
            <div className="section-label">Send a message</div>
            <div className="card mt-12">
              <div className="form-row">
                <div className="form-group">
                  <label>First name</label>
                  <input type="text" placeholder="Kofi" />
                </div>
                <div className="form-group">
                  <label>Last name</label>
                  <input type="text" placeholder="Mensah" />
                </div>
              </div>
              <div className="form-group">
                <label>Email address</label>
                <input type="email" placeholder="kofi@example.com" />
              </div>
              <div className="form-group">
                <label>Organisation</label>
                <input type="text" placeholder="Company or institution" />
              </div>
              <div className="form-group">
                <label>Topic</label>
                <select>
                  <option>General enquiry</option>
                  <option>MoMo provider partnership</option>
                  <option>Investor relations</option>
                  <option>Press / media</option>
                  <option>Developer / API access</option>
                  <option>Technical support</option>
                  <option>Complaint or dispute</option>
                </select>
              </div>
              <div className="form-group">
                <label>Message</label>
                <textarea placeholder="Tell us how we can help or what you are working on..."></textarea>
              </div>
              <button className="btn btn-primary w-full">Send message</button>
            </div>
          </div>
          <div>
            <div className="section-label">Other contact points</div>
            <div className="flex flex-col gap-12 mt-12">
              <div className="card">
                <h3>General support</h3>
                <p className="mt-4 text-sm">
                  support@kobosave.com
                  <br />
                  0800-KBO-SAVE (toll-free)
                </p>
              </div>
              <div className="card">
                <h3>MoMo provider partnerships</h3>
                <p className="mt-4 text-sm">
                  partners@kobosave.com
                  <br />
                  Webhook + API integration agreements
                </p>
              </div>
              <div className="card">
                <h3>Investor relations</h3>
                <p className="mt-4 text-sm">
                  investors@kobosave.com
                  <br />
                  Pitch decks and financial model on request
                </p>
              </div>
              <div className="card">
                <h3>Press and media</h3>
                <p className="mt-4 text-sm">
                  press@kobosave.com
                  <br />
                  Press kit, logos, and spokesperson available
                </p>
              </div>
              <div className="card">
                <h3>Developer and API access</h3>
                <p className="mt-4 text-sm">
                  dev@kobosave.com
                  <br />
                  Sandbox access, webhook testing, API docs
                </p>
              </div>
              <div className="card">
                <h3>Head office</h3>
                <p className="mt-4 text-sm">
                  Accra, Greater Accra Region
                  <br />
                  Ghana, West Africa
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;

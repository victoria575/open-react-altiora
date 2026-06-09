"use client";

import type { Metadata } from "next";

// Note: metadata can't be exported from client components in Next.js.
// A server wrapper would be needed for metadata — keeping this simple
// since the page title is set in layout metadata.

export default function ContactPage() {
  return (
    <>
      <style>{`
        .contact-grid {
          min-height: 100vh;
          display: grid;
          grid-template-columns: 1fr 1fr;
          background: var(--white);
        }
        .contact-left {
          padding: 160px 60px 80px;
          display: flex;
          flex-direction: column;
          justify-content: center;
          border-right: 1px solid var(--borderl);
        }
        .contact-right {
          padding: 160px 60px 80px;
          display: flex;
          flex-direction: column;
          justify-content: center;
          background: var(--cream);
        }
        .form-input {
          font-family: var(--font-sans);
          font-size: 15px;
          color: var(--navy);
          background: var(--white);
          border: 1px solid var(--borderl);
          padding: 14px 16px;
          outline: none;
          transition: border-color .2s;
          width: 100%;
        }
        .form-input:focus { border-color: var(--orange); }
        .form-label {
          font-family: var(--font-dm-mono), monospace;
          font-size: 9px;
          letter-spacing: .3em;
          text-transform: uppercase;
          color: var(--navy);
        }
        @media (max-width: 768px) {
          .contact-grid { grid-template-columns: 1fr !important; }
          .contact-left, .contact-right { padding: 80px 24px !important; }
        }
      `}</style>

      <div className="contact-grid">
        {/* Left: copy */}
        <div className="contact-left">
          <div className="eyebrow" style={{ marginBottom: "28px" }}>
            Contact
          </div>
          <h1
            style={{
              fontFamily: "var(--font-serif)",
              fontSize: "clamp(40px, 5vw, 72px)",
              fontWeight: 300,
              color: "var(--navy)",
              letterSpacing: "-.03em",
              lineHeight: 1.0,
              marginBottom: "32px",
            }}
          >
            Every engagement
            <br />
            starts with a
            <br />
            <em>conversation.</em>
          </h1>
          <p
            style={{
              fontFamily: "var(--font-sans)",
              fontSize: "15px",
              color: "var(--mid)",
              lineHeight: 1.8,
              maxWidth: "360px",
              marginBottom: "48px",
            }}
          >
            Tell us where you are and where you want to go. We will respond
            within two business days.
          </p>

          <div
            style={{
              paddingTop: "40px",
              borderTop: "1px solid var(--borderl)",
            }}
          >
            <p
              style={{
                fontFamily: "var(--font-dm-mono), monospace",
                fontSize: "9px",
                letterSpacing: ".3em",
                textTransform: "uppercase",
                color: "var(--mid)",
                marginBottom: "12px",
              }}
            >
              Direct
            </p>
            <a
              href="mailto:victoria@vectoramedia.com"
              className="link-orange"
              style={{ fontSize: "15px", fontFamily: "var(--font-sans)" }}
            >
              victoria@vectoramedia.com
            </a>
            <p
              style={{
                fontFamily: "var(--font-dm-mono), monospace",
                fontSize: "9px",
                letterSpacing: ".25em",
                textTransform: "uppercase",
                color: "var(--mid)",
                marginTop: "32px",
              }}
            >
              Los Angeles · Miami · New York
            </p>
          </div>
        </div>

        {/* Right: form */}
        <div className="contact-right">
          <form
            name="contact"
            method="POST"
            data-netlify="true"
            netlify-honeypot="bot-field"
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "24px",
              maxWidth: "480px",
            }}
          >
            <input type="hidden" name="form-name" value="contact" />
            <p style={{ display: "none" }}>
              <label>
                Do not fill this out: <input name="bot-field" />
              </label>
            </p>

            {[
              { id: "name",    label: "Name",    type: "text",  required: true },
              { id: "company", label: "Company", type: "text",  required: false },
              { id: "email",   label: "Email",   type: "email", required: true },
            ].map((field) => (
              <div key={field.id} style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                <label htmlFor={field.id} className="form-label">
                  {field.label}
                  {field.required && (
                    <span style={{ color: "var(--orange)" }}> *</span>
                  )}
                </label>
                <input
                  id={field.id}
                  name={field.id}
                  type={field.type}
                  required={field.required}
                  className="form-input"
                />
              </div>
            ))}

            <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
              <label htmlFor="service" className="form-label">
                Type of engagement
              </label>
              <select id="service" name="service" className="form-input" style={{ appearance: "none", WebkitAppearance: "none" }}>
                <option value="">— Select —</option>
                <option value="Strategy Engagement">Strategy Engagement</option>
                <option value="Advisory Retainer">Advisory Retainer</option>
                <option value="Embedded Consulting">Embedded Consulting</option>
                <option value="Not sure yet">Not sure yet</option>
              </select>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
              <label htmlFor="market" className="form-label">
                Market / Region
              </label>
              <select id="market" name="market" className="form-input" style={{ appearance: "none", WebkitAppearance: "none" }}>
                <option value="">— Select —</option>
                <option value="United States">United States</option>
                <option value="Gulf Region (UAE / KSA)">Gulf Region (UAE / KSA)</option>
                <option value="Southeast Asia">Southeast Asia</option>
                <option value="Europe">Europe</option>
                <option value="Multiple markets">Multiple markets</option>
                <option value="Other / Not sure">Other / Not sure</option>
              </select>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
              <label htmlFor="message" className="form-label">
                What are you working on?
                <span style={{ color: "var(--orange)" }}> *</span>
              </label>
              <textarea
                id="message"
                name="message"
                required
                rows={5}
                className="form-input"
                style={{ resize: "vertical" }}
              />
            </div>

            <button type="submit" className="btn-orange-sm" style={{ alignSelf: "flex-start" }}>
              Send message →
            </button>
          </form>
        </div>
      </div>
    </>
  );
}

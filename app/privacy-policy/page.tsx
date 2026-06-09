import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Privacy Policy | Altiora Group",
  description:
    "Privacy Policy for Altiora Group. Learn how we collect, use, and protect your personal information.",
  alternates: { canonical: "/privacy-policy" },
};

export default function PrivacyPage() {
  return (
    <>
      <style>{`
        .pp-nav {
          position: fixed;
          top: 0; left: 0; right: 0;
          z-index: 500;
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 24px 60px;
          background: rgba(250,250,248,0.97);
          backdrop-filter: blur(12px);
          box-shadow: 0 1px 0 var(--borderl);
        }
        .pp-nav-logo {
          font-family: var(--font-dm-sans), sans-serif;
          font-size: 13px;
          font-weight: 500;
          letter-spacing: .18em;
          text-transform: uppercase;
          color: var(--navy);
          text-decoration: none;
        }
        .pp-nav-back {
          font-family: var(--font-dm-mono), monospace;
          font-size: 10px;
          letter-spacing: .18em;
          text-transform: uppercase;
          color: var(--mid);
          text-decoration: none;
          transition: color .2s;
        }
        .pp-nav-back:hover { color: var(--orange); }
        .pp-link { color: var(--orange); text-decoration: none; }
        .pp-link:hover { text-decoration: underline; }
        .pp-footer-back {
          font-family: var(--font-dm-mono), monospace;
          font-size: 10px;
          letter-spacing: .18em;
          text-transform: uppercase;
          color: rgba(255,255,255,.45);
          text-decoration: none;
          transition: color .2s;
        }
        .pp-footer-back:hover { color: var(--white); }
        @media (max-width: 768px) {
          .pp-nav { padding: 16px 24px; }
          .pp-wrap { padding: 120px 24px 80px !important; }
        }
      `}</style>

      <nav className="pp-nav" aria-label="Page navigation">
        <Link href="/" className="pp-nav-logo">Altiora</Link>
        <Link href="/" className="pp-nav-back">← Back to Altiora</Link>
      </nav>

      <div
        className="pp-wrap"
        style={{
          maxWidth: "760px",
          margin: "0 auto",
          padding: "140px 40px 100px",
        }}
      >
        <div className="eyebrow" style={{ marginBottom: "20px" }}>Legal</div>
        <h1
          style={{
            fontFamily: "var(--font-serif)",
            fontSize: "clamp(28px, 4vw, 48px)",
            fontWeight: 600,
            lineHeight: 1.1,
            letterSpacing: "-.02em",
            color: "var(--navy)",
            marginBottom: "12px",
          }}
        >
          Privacy Policy
        </h1>
        <p
          style={{
            fontFamily: "var(--font-dm-mono), monospace",
            fontSize: "11px",
            letterSpacing: ".15em",
            color: "var(--mid)",
            marginBottom: "56px",
            paddingBottom: "32px",
            borderBottom: "1px solid var(--borderl)",
          }}
        >
          Last updated: May 2026
        </p>

        <div
          style={{
            fontFamily: "var(--font-sans)",
            fontSize: "15px",
            lineHeight: 1.8,
            color: "rgba(15,21,53,0.72)",
          }}
        >
          <p style={{ marginBottom: "16px" }}>
            Altiora Group (&ldquo;Altiora,&rdquo; &ldquo;we,&rdquo; &ldquo;us,&rdquo; or &ldquo;our&rdquo;) is committed to
            protecting your privacy. This Privacy Policy explains how we
            collect, use, disclose, and safeguard your information when you
            visit our website at{" "}
            <a href="https://altiora-us.com" className="pp-link">
              altiora-us.com
            </a>{" "}
            or contact us through our services.
          </p>
          <p style={{ marginBottom: "16px" }}>
            Please read this policy carefully. If you disagree with its terms,
            please discontinue use of our site.
          </p>

          {[
            {
              num: "1",
              title: "Information We Collect",
              content: (
                <>
                  <p style={{ marginBottom: "12px" }}>
                    We may collect the following types of information:
                  </p>
                  <ul style={{ paddingLeft: "24px", marginBottom: "16px", display: "flex", flexDirection: "column" as const, gap: "8px" }}>
                    <li><strong style={{ color: "var(--navy)" }}>Information you provide directly</strong> — your name, email address, company name, and message content from our contact form.</li>
                    <li><strong style={{ color: "var(--navy)" }}>Usage data</strong> — IP address, browser type, pages visited, time spent, and referring URLs.</li>
                    <li><strong style={{ color: "var(--navy)" }}>Analytics data</strong> — collected via Google Analytics 4.</li>
                    <li><strong style={{ color: "var(--navy)" }}>LinkedIn data</strong> — professional demographics via the LinkedIn Insight Tag.</li>
                  </ul>
                </>
              ),
            },
            {
              num: "2",
              title: "How We Use Your Information",
              content: (
                <>
                  <ul style={{ paddingLeft: "24px", marginBottom: "16px", display: "flex", flexDirection: "column" as const, gap: "8px" }}>
                    <li>Respond to your inquiries and provide requested services</li>
                    <li>Improve our website, content, and service offerings</li>
                    <li>Understand how visitors find and use our site</li>
                    <li>Send follow-up communications (you may opt out at any time)</li>
                    <li>Comply with legal obligations</li>
                  </ul>
                  <p style={{ marginBottom: "16px" }}>We do not sell, rent, or trade your personal information to third parties.</p>
                </>
              ),
            },
            {
              num: "3",
              title: "Cookies and Tracking Technologies",
              content: (
                <>
                  <ul style={{ paddingLeft: "24px", marginBottom: "16px", display: "flex", flexDirection: "column" as const, gap: "8px" }}>
                    <li><strong style={{ color: "var(--navy)" }}>Google Analytics 4</strong> — anonymized usage data. Opt out via <a href="https://tools.google.com/dlpage/gaoptout" target="_blank" rel="noopener noreferrer" className="pp-link">Google&apos;s opt-out tool</a>.</li>
                    <li><strong style={{ color: "var(--navy)" }}>LinkedIn Insight Tag</strong> — conversion tracking. Opt out via <a href="https://www.linkedin.com/psettings/guest-controls/retargeting-opt-out" target="_blank" rel="noopener noreferrer" className="pp-link">LinkedIn&apos;s opt-out page</a>.</li>
                  </ul>
                  <p style={{ marginBottom: "16px" }}>You can control cookies through your browser settings.</p>
                </>
              ),
            },
            {
              num: "4",
              title: "Data Storage and Security",
              content: (
                <>
                  <p style={{ marginBottom: "16px" }}>Contact form submissions are processed and stored via Netlify Forms. We implement reasonable technical and organizational measures to protect your personal data.</p>
                  <p style={{ marginBottom: "16px" }}>No method of internet transmission is 100% secure. We cannot guarantee absolute security.</p>
                </>
              ),
            },
            {
              num: "5",
              title: "Third-Party Services",
              content: (
                <ul style={{ paddingLeft: "24px", marginBottom: "16px", display: "flex", flexDirection: "column" as const, gap: "8px" }}>
                  <li><a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer" className="pp-link">Google Analytics — Privacy Policy</a></li>
                  <li><a href="https://www.linkedin.com/legal/privacy-policy" target="_blank" rel="noopener noreferrer" className="pp-link">LinkedIn — Privacy Policy</a></li>
                  <li><a href="https://www.netlify.com/privacy/" target="_blank" rel="noopener noreferrer" className="pp-link">Netlify — Privacy Policy</a></li>
                </ul>
              ),
            },
            {
              num: "6",
              title: "Your Rights",
              content: (
                <>
                  <ul style={{ paddingLeft: "24px", marginBottom: "16px", display: "flex", flexDirection: "column" as const, gap: "8px" }}>
                    <li>Right to access your personal data</li>
                    <li>Right to request correction of inaccurate data</li>
                    <li>Right to request deletion of your data</li>
                    <li>Right to opt out of marketing communications</li>
                    <li>EEA residents have rights under GDPR</li>
                    <li>California residents have rights under CCPA</li>
                  </ul>
                  <p style={{ marginBottom: "16px" }}>To exercise any of these rights, please contact us using the details below.</p>
                </>
              ),
            },
            {
              num: "7",
              title: "Data Retention",
              content: <p style={{ marginBottom: "16px" }}>We retain contact form submissions for as long as necessary to respond to your inquiry, typically no longer than 3 years unless required by law.</p>,
            },
            {
              num: "8",
              title: "Children's Privacy",
              content: <p style={{ marginBottom: "16px" }}>Our website is not directed to individuals under 16. We do not knowingly collect personal information from children.</p>,
            },
            {
              num: "9",
              title: "Changes to This Policy",
              content: <p style={{ marginBottom: "16px" }}>We may update this Privacy Policy from time to time. Continued use of our site after changes constitutes acceptance of the updated policy.</p>,
            },
          ].map((section) => (
            <div key={section.num}>
              <h2
                style={{
                  fontFamily: "var(--font-sans)",
                  fontSize: "20px",
                  fontWeight: 600,
                  color: "var(--navy)",
                  margin: "44px 0 12px",
                }}
              >
                {section.num}. {section.title}
              </h2>
              {section.content}
            </div>
          ))}

          <h2
            style={{
              fontFamily: "var(--font-sans)",
              fontSize: "20px",
              fontWeight: 600,
              color: "var(--navy)",
              margin: "44px 0 12px",
            }}
          >
            10. Contact Us
          </h2>
          <div
            style={{
              marginTop: "24px",
              padding: "28px 32px",
              background: "var(--cream)",
              borderLeft: "3px solid var(--orange)",
            }}
          >
            <p style={{ marginBottom: "6px" }}>
              <strong style={{ color: "var(--navy)" }}>Altiora Group</strong>
            </p>
            <p style={{ marginBottom: "6px" }}>
              Email:{" "}
              <a href="mailto:victoria@vectoramedia.com" className="pp-link">
                victoria@vectoramedia.com
              </a>
            </p>
            <p style={{ marginBottom: "6px" }}>
              Website:{" "}
              <a href="https://altiora-us.com" className="pp-link">
                altiora-us.com
              </a>
            </p>
            <p>Locations: Los Angeles · Miami · New York</p>
          </div>
        </div>
      </div>

      <footer
        style={{
          background: "var(--navy)",
          padding: "40px 60px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          flexWrap: "wrap",
          gap: "20px",
        }}
      >
        <span
          style={{
            fontFamily: "var(--font-dm-mono), monospace",
            fontSize: "10px",
            letterSpacing: ".12em",
            color: "rgba(255,255,255,.3)",
          }}
        >
          © {new Date().getFullYear()} Altiora Group. All rights reserved.
        </span>
        <Link href="/" className="pp-footer-back">
          ← Back to Altiora
        </Link>
      </footer>
    </>
  );
}

import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About | Altiora",
  description:
    "Altiora is a founder-led strategy consultancy. Victoria leads every engagement directly.",
};

const ENGAGEMENT_TYPES = [
  {
    type: "Strategy",
    desc: "A defined engagement with a specific brief — market entry, positioning, growth architecture. Clear deliverables. Defined timeline.",
  },
  {
    type: "Advisory",
    desc: "Ongoing strategic counsel for founders and leadership teams. Monthly access. A thinking partner through the decisions that matter.",
  },
  {
    type: "Embedded",
    desc: "Victoria works inside your team for a defined period — attending your meetings, shaping decisions in real time, building internal capability.",
  },
];

const CREDENTIALS = [
  "Woman-Owned Small Business (Verified)",
  "SAM.gov Registered Contractor",
  "15+ years cross-border strategy",
  "Markets: US · UAE · Singapore · Europe",
  "Disciplines: GTM · Operations · AI · Digital",
  "Los Angeles · Miami · New York",
];

export default function AboutPage() {
  return (
    <>
      <style>{`
        .about-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 100px;
          align-items: start;
        }
        .engagement-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 2px;
        }
        .engagement-card {
          padding: 48px 36px;
          background: var(--white);
          position: relative;
          transition: background .25s;
        }
        .engagement-card::after {
          content: '';
          position: absolute;
          bottom: 0; left: 0;
          width: 100%; height: 2px;
          background: var(--orange);
          transform: scaleX(0);
          transform-origin: left;
          transition: transform .3s ease;
        }
        .engagement-card:hover { background: var(--cream); }
        .engagement-card:hover::after { transform: scaleX(1); }
        @media (max-width: 768px) {
          .about-grid { grid-template-columns: 1fr !important; gap: 48px; }
          .engagement-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>

      {/* Header */}
      <section
        style={{
          padding: "160px 60px 80px",
          background: "var(--white)",
          borderBottom: "1px solid var(--borderl)",
        }}
      >
        <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
          <div className="eyebrow" style={{ marginBottom: "24px" }}>
            About
          </div>
          <h1
            style={{
              fontFamily: "var(--font-serif)",
              fontSize: "clamp(40px, 6vw, 80px)",
              fontWeight: 300,
              color: "var(--navy)",
              letterSpacing: "-.03em",
              lineHeight: 1.0,
              maxWidth: "700px",
            }}
          >
            The firm behind
            <br />
            <em>the strategy.</em>
          </h1>
        </div>
      </section>

      {/* About content */}
      <section style={{ padding: "100px 60px", background: "var(--white)" }}>
        <div
          className="about-grid"
          style={{ maxWidth: "1200px", margin: "0 auto" }}
        >
          <div>
            <h2
              style={{
                fontFamily: "var(--font-serif)",
                fontSize: "clamp(28px, 3vw, 42px)",
                fontWeight: 300,
                color: "var(--navy)",
                letterSpacing: "-.02em",
                lineHeight: 1.15,
                marginBottom: "32px",
              }}
            >
              Altiora is not a large firm
              that puts a senior name
              on the proposal.
            </h2>
            <p
              style={{
                fontFamily: "var(--font-sans)",
                fontSize: "15px",
                color: "var(--mid)",
                lineHeight: 1.8,
                marginBottom: "20px",
              }}
            >
              We are a founder-led consultancy. Victoria leads every
              engagement — from the first conversation through final delivery.
              That is a structural feature, not a marketing claim.
            </p>
            <p
              style={{
                fontFamily: "var(--font-sans)",
                fontSize: "15px",
                color: "var(--mid)",
                lineHeight: 1.8,
                marginBottom: "20px",
              }}
            >
              The work spans fifteen years and four regions — the United States,
              the Gulf, Southeast Asia, and Europe. That range is not a talking
              point. It is what allows Altiora to distinguish between a strategy
              that works in theory and one that works in the specific market,
              culture, and competitive context a client is actually entering.
            </p>
            <p
              style={{
                fontFamily: "var(--font-sans)",
                fontSize: "15px",
                color: "var(--mid)",
                lineHeight: 1.8,
                marginBottom: "20px",
              }}
            >
              Altiora works with companies navigating moments that require more
              than execution — expansion into new markets, repositioning under
              pressure, and the organizational shifts that real growth demands.
            </p>
            <p
              style={{
                fontFamily: "var(--font-sans)",
                fontSize: "15px",
                color: "var(--mid)",
                lineHeight: 1.8,
              }}
            >
              The difference between a market that looks attractive on a
              spreadsheet and one that actually works when you enter it is
              almost always a question of understanding. That is what Altiora
              is built to provide.
            </p>
          </div>

          <div>
            <div
              style={{
                background: "var(--cream)",
                padding: "48px 40px",
                marginBottom: "32px",
              }}
            >
              <div className="eyebrow" style={{ marginBottom: "24px" }}>
                Credentials
              </div>
              <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
                {CREDENTIALS.map((item) => (
                  <li
                    key={item}
                    style={{
                      fontFamily: "var(--font-dm-mono), monospace",
                      fontSize: "10px",
                      letterSpacing: ".15em",
                      textTransform: "uppercase",
                      color: "var(--navy)",
                      paddingBottom: "16px",
                      marginBottom: "16px",
                      borderBottom: "1px solid var(--borderl)",
                    }}
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div
              style={{
                borderLeft: "3px solid var(--orange)",
                paddingLeft: "24px",
              }}
            >
              <p
                style={{
                  fontFamily: "var(--font-serif)",
                  fontSize: "18px",
                  fontStyle: "italic",
                  color: "var(--navy)",
                  lineHeight: 1.6,
                  marginBottom: "12px",
                }}
              >
                &ldquo;We take on a small number of engagements at a time,
                deliberately. Attention is not scalable.&rdquo;
              </p>
              <p
                style={{
                  fontFamily: "var(--font-dm-mono), monospace",
                  fontSize: "9px",
                  letterSpacing: ".2em",
                  textTransform: "uppercase",
                  color: "var(--mid)",
                }}
              >
                Victoria — Founder
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Ways to engage */}
      <section style={{ padding: "100px 60px", background: "var(--cream)" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
          <div className="eyebrow" style={{ marginBottom: "48px" }}>
            Ways to work with us
          </div>
          <div className="engagement-grid">
            {ENGAGEMENT_TYPES.map((item) => (
              <div key={item.type} className="engagement-card">
                <p
                  style={{
                    fontFamily: "var(--font-serif)",
                    fontSize: "22px",
                    fontWeight: 400,
                    color: "var(--navy)",
                    marginBottom: "16px",
                  }}
                >
                  {item.type}
                </p>
                <p
                  style={{
                    fontFamily: "var(--font-sans)",
                    fontSize: "14px",
                    color: "var(--mid)",
                    lineHeight: 1.8,
                  }}
                >
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section
        style={{
          padding: "100px 60px",
          background: "var(--navy)",
          textAlign: "center",
        }}
      >
        <div style={{ maxWidth: "480px", margin: "0 auto" }}>
          <h2
            style={{
              fontFamily: "var(--font-serif)",
              fontSize: "clamp(32px, 4vw, 48px)",
              fontWeight: 300,
              color: "var(--white)",
              letterSpacing: "-.02em",
              lineHeight: 1.1,
              marginBottom: "32px",
            }}
          >
            Let us talk about
            whether there is a fit.
          </h2>
          <Link href="/contact" className="btn-orange-sm">
            Get in touch →
          </Link>
        </div>
      </section>
    </>
  );
}

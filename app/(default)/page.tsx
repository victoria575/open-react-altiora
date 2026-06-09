import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Altiora | Expansion · Execution · Change",
  description:
    "Altiora helps ambitious companies navigate expansion, execution, and change with strategies built for the realities they operate in.",
};

const SERVICES = [
  {
    area: "Expansion",
    description:
      "Market entry, international growth, and cross-border strategy for companies ready to move beyond their home market.",
  },
  {
    area: "Execution",
    description:
      "Translating strategy into operational reality — from go-to-market plans to team alignment and performance infrastructure.",
  },
  {
    area: "Change",
    description:
      "Navigating transitions: repositioning, restructuring, pivots, and the organizational shifts that growth demands.",
  },
];

const OUTCOMES = [
  {
    client: "Smart Meals",
    location: "Dubai, UAE",
    result:
      "Conversion rate grew from 1.8% to 6.5%. Returning users climbed from 12% to 38%. CAC reduced by 27%.",
  },
  {
    client: "Pongbot",
    location: "USA",
    result:
      "Chinese manufacturer entering U.S. sports-tech. 25 branded content pieces produced. 9 strategic partnerships established.",
  },
  {
    client: "The Savants AI",
    location: "USA",
    result:
      "Bounce rate dropped from 60% to 17%. Page depth engagement grew from 6% to 54%. Launched across 7 platforms in 30 days.",
  },
];

export default function Home() {
  return (
    <>
      <style>{`
        .hero-section {
          min-height: 100vh;
          display: flex;
          flex-direction: column;
          justify-content: flex-end;
          padding: 0 60px 80px;
          background: var(--white);
          position: relative;
        }
        .service-card {
          padding: 48px 40px;
          background: var(--white);
          border-top: 1px solid var(--borderl);
          position: relative;
          transition: background .25s;
        }
        .service-card::after {
          content: '';
          position: absolute;
          bottom: 0; left: 0;
          width: 100%; height: 2px;
          background: var(--orange);
          transform: scaleX(0);
          transform-origin: left;
          transition: transform .3s ease;
        }
        .service-card:hover { background: var(--cream); }
        .service-card:hover::after { transform: scaleX(1); }
        @media (max-width: 768px) {
          .hero-section { padding: 0 24px 80px; }
          .hero-locations { display: none; }
          .founder-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>

      {/* ── Hero ─────────────────────────────────────────────── */}
      <section className="hero-section">
        <div style={{ maxWidth: "900px" }}>
          <div className="eyebrow" style={{ marginBottom: "32px" }}>
            Altiora Group
          </div>
          <h1
            style={{
              fontFamily: "var(--font-serif)",
              fontSize: "clamp(48px, 7vw, 96px)",
              fontWeight: 300,
              lineHeight: 1.0,
              letterSpacing: "-.03em",
              color: "var(--navy)",
              marginBottom: "32px",
            }}
          >
            Sustainable growth
            <br />
            <em>starts with</em>
            <br />
            understanding.
          </h1>
          <p
            style={{
              fontFamily: "var(--font-sans)",
              fontSize: "16px",
              color: "var(--mid)",
              maxWidth: "480px",
              lineHeight: 1.7,
              marginBottom: "48px",
            }}
          >
            Altiora helps ambitious companies navigate expansion, execution,
            and change with strategies built for the realities they operate in.
          </p>
          <div style={{ display: "flex", gap: "24px", flexWrap: "wrap" }}>
            <Link href="/services" className="btn-navy">
              See the work →
            </Link>
            <Link href="/contact" className="btn-outline">
              Start a conversation
            </Link>
          </div>
        </div>

        <div
          className="hero-locations"
          style={{
            position: "absolute",
            right: "60px",
            bottom: "80px",
            textAlign: "right",
          }}
        >
          <p
            style={{
              fontFamily: "var(--font-dm-mono), monospace",
              fontSize: "9px",
              letterSpacing: ".3em",
              textTransform: "uppercase",
              color: "var(--mid)",
              lineHeight: 2,
            }}
          >
            Los Angeles
            <br />
            Miami
            <br />
            New York
          </p>
        </div>
      </section>

      {/* ── Services ────────────────────────────────────────── */}
      <section style={{ padding: "120px 60px", background: "var(--cream)" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
          <div className="eyebrow" style={{ marginBottom: "48px" }}>
            How we work
          </div>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
              gap: "2px",
            }}
          >
            {SERVICES.map((s) => (
              <div key={s.area} className="service-card">
                <p
                  style={{
                    fontFamily: "var(--font-dm-mono), monospace",
                    fontSize: "9px",
                    letterSpacing: ".3em",
                    textTransform: "uppercase",
                    color: "var(--orange)",
                    marginBottom: "20px",
                  }}
                >
                  {s.area}
                </p>
                <p
                  style={{
                    fontFamily: "var(--font-sans)",
                    fontSize: "15px",
                    color: "rgba(15,21,53,0.7)",
                    lineHeight: 1.7,
                  }}
                >
                  {s.description}
                </p>
              </div>
            ))}
          </div>

          <div
            style={{
              marginTop: "64px",
              paddingTop: "48px",
              borderTop: "1px solid var(--borderl)",
              display: "flex",
              gap: "48px",
              flexWrap: "wrap",
              alignItems: "center",
            }}
          >
            <p
              style={{
                fontFamily: "var(--font-dm-mono), monospace",
                fontSize: "9px",
                letterSpacing: ".3em",
                textTransform: "uppercase",
                color: "var(--mid)",
              }}
            >
              Engagement types
            </p>
            {["Strategy", "Advisory", "Embedded"].map((type) => (
              <span
                key={type}
                style={{
                  fontFamily: "var(--font-sans)",
                  fontSize: "14px",
                  color: "var(--navy)",
                  borderBottom: "1px solid var(--borderl)",
                  paddingBottom: "2px",
                }}
              >
                {type}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ── Selected Outcomes ────────────────────────────────── */}
      <section style={{ padding: "120px 60px", background: "var(--navy)" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "flex-end",
              marginBottom: "64px",
              flexWrap: "wrap",
              gap: "24px",
            }}
          >
            <div>
              <p
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "12px",
                  fontFamily: "var(--font-dm-mono), monospace",
                  fontSize: "9px",
                  letterSpacing: ".4em",
                  textTransform: "uppercase",
                  color: "rgba(255,255,255,.4)",
                  marginBottom: "16px",
                }}
              >
                <span
                  style={{
                    display: "block",
                    width: "18px",
                    height: "1px",
                    background: "rgba(255,255,255,.4)",
                  }}
                />
                Selected outcomes
              </p>
              <h2
                style={{
                  fontFamily: "var(--font-serif)",
                  fontSize: "clamp(32px, 4vw, 52px)",
                  fontWeight: 300,
                  color: "var(--white)",
                  letterSpacing: "-.02em",
                }}
              >
                Results that compound.
              </h2>
            </div>
            <Link href="/services" className="work-link">
              All work →
            </Link>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
              gap: "1px",
              background: "var(--border)",
            }}
          >
            {OUTCOMES.map((o) => (
              <div key={o.client} className="outcome-card">
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "flex-start",
                    marginBottom: "24px",
                    gap: "12px",
                  }}
                >
                  <p
                    style={{
                      fontFamily: "var(--font-serif)",
                      fontSize: "22px",
                      fontWeight: 400,
                      color: "var(--white)",
                    }}
                  >
                    {o.client}
                  </p>
                  <span
                    style={{
                      fontFamily: "var(--font-dm-mono), monospace",
                      fontSize: "9px",
                      letterSpacing: ".2em",
                      textTransform: "uppercase",
                      color: "var(--mid)",
                      whiteSpace: "nowrap",
                      paddingTop: "4px",
                    }}
                  >
                    {o.location}
                  </span>
                </div>
                <p
                  style={{
                    fontFamily: "var(--font-sans)",
                    fontSize: "14px",
                    color: "rgba(255,255,255,.55)",
                    lineHeight: 1.7,
                  }}
                >
                  {o.result}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Victoria / Founder section ───────────────────────── */}
      <section style={{ padding: "120px 60px", background: "var(--white)" }}>
        <div
          className="founder-grid"
          style={{
            maxWidth: "1200px",
            margin: "0 auto",
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "80px",
            alignItems: "center",
          }}
        >
          <div>
            <div className="eyebrow" style={{ marginBottom: "28px" }}>
              Who you&apos;re working with
            </div>
            <h2
              style={{
                fontFamily: "var(--font-serif)",
                fontSize: "clamp(36px, 4vw, 56px)",
                fontWeight: 300,
                color: "var(--navy)",
                letterSpacing: "-.02em",
                lineHeight: 1.1,
                marginBottom: "28px",
              }}
            >
              Every engagement
              <br />
              led by Victoria.
            </h2>
            <p
              style={{
                fontFamily: "var(--font-sans)",
                fontSize: "15px",
                color: "var(--mid)",
                lineHeight: 1.8,
                marginBottom: "16px",
              }}
            >
              Altiora is not a firm that sells senior access and delivers junior
              execution. Victoria leads every engagement directly — from the
              first conversation through final delivery. That is a structural
              feature, not a marketing claim.
            </p>
            <p
              style={{
                fontFamily: "var(--font-sans)",
                fontSize: "15px",
                color: "var(--mid)",
                lineHeight: 1.8,
                marginBottom: "40px",
              }}
            >
              The work draws on fifteen years of strategy across the US, the
              Gulf, Southeast Asia, and Europe. Different markets reward
              different playbooks. Understanding which one applies — and why —
              is where most strategies either hold or fall apart.
            </p>

            {/* Markets strip */}
            <div
              style={{
                display: "flex",
                gap: "0",
                flexWrap: "wrap",
                marginBottom: "32px",
              }}
            >
              {[
                { market: "United States", flag: "🇺🇸" },
                { market: "Gulf Region", flag: "🇦🇪" },
                { market: "Southeast Asia", flag: "🌏" },
                { market: "Europe", flag: "🇪🇺" },
              ].map((item, i) => (
                <div
                  key={item.market}
                  style={{
                    paddingRight: "24px",
                    marginRight: "24px",
                    borderRight: i < 3 ? "1px solid var(--borderl)" : "none",
                  }}
                >
                  <p
                    style={{
                      fontFamily: "var(--font-dm-mono), monospace",
                      fontSize: "8px",
                      letterSpacing: ".2em",
                      textTransform: "uppercase",
                      color: "var(--mid)",
                      lineHeight: 1.6,
                    }}
                  >
                    {item.market}
                  </p>
                </div>
              ))}
            </div>

            <div
              style={{
                display: "flex",
                gap: "32px",
                flexWrap: "wrap",
                paddingTop: "24px",
                borderTop: "1px solid var(--borderl)",
              }}
            >
              {[
                "Woman-Owned Small Business (Verified)",
                "SAM.gov Registered Contractor",
              ].map((credential) => (
                <p
                  key={credential}
                  style={{
                    fontFamily: "var(--font-dm-mono), monospace",
                    fontSize: "9px",
                    letterSpacing: ".2em",
                    textTransform: "uppercase",
                    color: "var(--mid)",
                  }}
                >
                  {credential}
                </p>
              ))}
            </div>
          </div>

          <div
            style={{
              background: "var(--cream)",
              padding: "56px 48px",
              borderLeft: "3px solid var(--orange)",
            }}
          >
            <p
              style={{
                fontFamily: "var(--font-serif)",
                fontSize: "clamp(22px, 3vw, 30px)",
                fontWeight: 300,
                fontStyle: "italic",
                color: "var(--navy)",
                lineHeight: 1.5,
                marginBottom: "32px",
              }}
            >
              &ldquo;Most strategies fail not because the thinking was wrong
              — but because the reality wasn&apos;t understood deeply enough
              before the plan was written.&rdquo;
            </p>
            <p
              style={{
                fontFamily: "var(--font-dm-mono), monospace",
                fontSize: "10px",
                letterSpacing: ".2em",
                textTransform: "uppercase",
                color: "var(--mid)",
                marginBottom: "40px",
              }}
            >
              Victoria — Founder, Altiora
            </p>
            <Link href="/about" className="work-link">
              About Altiora →
            </Link>
          </div>
        </div>
      </section>

      {/* ── Contact invite ───────────────────────────────────── */}
      <section
        style={{
          padding: "120px 60px",
          background: "var(--cream)",
          textAlign: "center",
        }}
      >
        <div style={{ maxWidth: "640px", margin: "0 auto" }}>
          <div
            className="eyebrow"
            style={{ justifyContent: "center", marginBottom: "28px" }}
          >
            Start here
          </div>
          <h2
            style={{
              fontFamily: "var(--font-serif)",
              fontSize: "clamp(40px, 5vw, 68px)",
              fontWeight: 300,
              color: "var(--navy)",
              letterSpacing: "-.02em",
              lineHeight: 1.1,
              marginBottom: "24px",
            }}
          >
            The right strategy
            <br />
            begins with a
            <br />
            <em>good conversation.</em>
          </h2>
          <p
            style={{
              fontFamily: "var(--font-sans)",
              fontSize: "15px",
              color: "var(--mid)",
              lineHeight: 1.7,
              marginBottom: "40px",
            }}
          >
            Tell us where you are and where you want to go. We will tell you
            honestly whether Altiora is the right fit.
          </p>
          <Link href="/contact" className="btn-primary">
            Get in touch →
          </Link>
        </div>
      </section>
    </>
  );
}

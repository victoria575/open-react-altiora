import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Services | Altiora",
  description:
    "Altiora works across expansion, execution, and change — with three engagement models: Strategy, Advisory, and Embedded.",
};

const SERVICES = [
  {
    area: "Expansion",
    label: "01",
    headline: "Moving into new markets with a strategy that holds.",
    body: "Market entry is where most companies underestimate what they don't know. Altiora has guided brands from a Chinese sports-tech manufacturer entering the US consumer market to a D2C food brand repositioning for growth in Dubai. The work starts with understanding what the target market actually rewards — and building the brand narrative, distribution strategy, and execution framework from there.",
    example: {
      client: "Pongbot",
      location: "USA",
      result: "Chinese manufacturer entering U.S. sports-tech. 25 branded content pieces produced. 9 strategic partnerships established.",
    },
  },
  {
    area: "Execution",
    label: "02",
    headline: "Closing the gap between strategy and what actually happens.",
    body: "Strategy documents don't move companies forward — execution does. When Smart Meals needed to understand why growth had plateaued in Dubai, the answer wasn't media spend. It was a positioning and funnel clarity problem. Altiora restructured their customer journey, refined messaging for the Dubai market, and rebuilt their retention framework.",
    example: {
      client: "Smart Meals",
      location: "Dubai, UAE",
      result: "Conversion rate: 1.8% → 6.5%. Returning users: 12% → 38%. CAC reduced by 27%.",
    },
  },
  {
    area: "Change",
    label: "03",
    headline: "Navigating the shifts that growth actually demands.",
    body: "Repositioning, restructuring, and organizational change are where strategy meets the hardest constraints. When The Savants AI needed to move from near-zero digital presence to full market activation, Altiora compressed the go-to-market timeline, rebuilt positioning for a non-technical audience, and executed a cross-platform launch.",
    example: {
      client: "The Savants AI",
      location: "USA",
      result: "Bounce rate: 60% → 17%. Page depth: 6% → 54%. 7 platforms launched in 30 days.",
    },
  },
];

const ENGAGEMENTS = [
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

export default function ServicesPage() {
  return (
    <>
      <style>{`
        .service-pillar {
          display: grid;
          grid-template-columns: 1fr 2fr;
          gap: 0;
          border-bottom: 1px solid var(--borderl);
          padding: 72px 0;
        }
        .service-pillar:first-child { border-top: 1px solid var(--borderl); }
        .pillar-left {
          padding-right: 60px;
          border-right: 1px solid var(--borderl);
        }
        .pillar-right { padding-left: 60px; }
        .pillar-example {
          margin-top: 32px;
          padding: 24px 28px;
          background: var(--cream);
          border-left: 3px solid var(--orange);
        }
        .engagement-card {
          padding: 48px 40px;
          background: var(--white);
          border-top: 1px solid var(--borderl);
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
          .service-pillar { grid-template-columns: 1fr; padding: 48px 0; }
          .pillar-left { border-right: none; padding-right: 0; padding-bottom: 32px; border-bottom: 1px solid var(--borderl); margin-bottom: 32px; }
          .pillar-right { padding-left: 0; }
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
            Services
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
              marginBottom: "28px",
            }}
          >
            Expansion.
            <br />
            Execution.
            <br />
            <em>Change.</em>
          </h1>
          <p
            style={{
              fontFamily: "var(--font-sans)",
              fontSize: "16px",
              color: "var(--mid)",
              maxWidth: "520px",
              lineHeight: 1.75,
            }}
          >
            Altiora works with companies navigating moments that require more
            than execution — entering a new market, closing the gap between
            strategy and reality, or making the organizational shifts that
            growth demands.
          </p>
        </div>
      </section>

      {/* Three service pillars */}
      <section style={{ padding: "80px 60px 100px", background: "var(--white)" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
          {SERVICES.map((s) => (
            <div key={s.area} className="service-pillar">
              <div className="pillar-left">
                <p
                  style={{
                    fontFamily: "var(--font-dm-mono), monospace",
                    fontSize: "9px",
                    letterSpacing: ".3em",
                    textTransform: "uppercase",
                    color: "var(--mid)",
                    marginBottom: "16px",
                  }}
                >
                  {s.label}
                </p>
                <p
                  style={{
                    fontFamily: "var(--font-serif)",
                    fontSize: "clamp(28px, 3vw, 42px)",
                    fontWeight: 300,
                    color: "var(--orange)",
                    letterSpacing: "-.01em",
                    lineHeight: 1.1,
                  }}
                >
                  {s.area}
                </p>
              </div>
              <div className="pillar-right">
                <p
                  style={{
                    fontFamily: "var(--font-serif)",
                    fontSize: "22px",
                    fontWeight: 400,
                    color: "var(--navy)",
                    lineHeight: 1.35,
                    marginBottom: "20px",
                  }}
                >
                  {s.headline}
                </p>
                <p
                  style={{
                    fontFamily: "var(--font-sans)",
                    fontSize: "15px",
                    color: "var(--mid)",
                    lineHeight: 1.8,
                  }}
                >
                  {s.body}
                </p>
                <div className="pillar-example">
                  <p
                    style={{
                      fontFamily: "var(--font-dm-mono), monospace",
                      fontSize: "9px",
                      letterSpacing: ".25em",
                      textTransform: "uppercase",
                      color: "var(--orange)",
                      marginBottom: "8px",
                    }}
                  >
                    {s.example.client} · {s.example.location}
                  </p>
                  <p
                    style={{
                      fontFamily: "var(--font-sans)",
                      fontSize: "13px",
                      color: "var(--navy)",
                      lineHeight: 1.7,
                    }}
                  >
                    {s.example.result}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Engagement types */}
      <section style={{ padding: "100px 60px", background: "var(--cream)" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 2fr",
              gap: "80px",
              alignItems: "start",
              marginBottom: "64px",
            }}
          >
            <div>
              <div className="eyebrow" style={{ marginBottom: "24px" }}>
                Ways to work together
              </div>
              <h2
                style={{
                  fontFamily: "var(--font-serif)",
                  fontSize: "clamp(32px, 3.5vw, 48px)",
                  fontWeight: 300,
                  color: "var(--navy)",
                  letterSpacing: "-.02em",
                  lineHeight: 1.1,
                }}
              >
                Three engagement
                <br />
                <em>models.</em>
              </h2>
            </div>
            <div>
              <p
                style={{
                  fontFamily: "var(--font-sans)",
                  fontSize: "15px",
                  color: "var(--mid)",
                  lineHeight: 1.8,
                }}
              >
                Every engagement is led directly by Victoria. The model
                varies — the access doesn&apos;t. Whether you need a
                defined project, ongoing counsel, or someone working
                inside your team, the engagement begins with a
                conversation to determine whether there is a genuine fit.
              </p>
            </div>
          </div>

          <div
            className="engagement-grid"
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(3, 1fr)",
              gap: "2px",
            }}
          >
            {ENGAGEMENTS.map((e) => (
              <div key={e.type} className="engagement-card">
                <p
                  style={{
                    fontFamily: "var(--font-serif)",
                    fontSize: "24px",
                    fontWeight: 400,
                    color: "var(--navy)",
                    marginBottom: "16px",
                  }}
                >
                  {e.type}
                </p>
                <p
                  style={{
                    fontFamily: "var(--font-sans)",
                    fontSize: "14px",
                    color: "var(--mid)",
                    lineHeight: 1.8,
                  }}
                >
                  {e.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* AI capabilities — brief mention */}
      <section style={{ padding: "80px 60px", background: "var(--white)" }}>
        <div
          style={{
            maxWidth: "1200px",
            margin: "0 auto",
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "80px",
            alignItems: "center",
            borderTop: "1px solid var(--borderl)",
            paddingTop: "80px",
          }}
        >
          <div>
            <div className="eyebrow" style={{ marginBottom: "24px" }}>
              Capabilities
            </div>
            <h2
              style={{
                fontFamily: "var(--font-serif)",
                fontSize: "clamp(28px, 3vw, 42px)",
                fontWeight: 300,
                color: "var(--navy)",
                letterSpacing: "-.02em",
                lineHeight: 1.1,
                marginBottom: "20px",
              }}
            >
              AI as a tool,
              <br />
              not the identity.
            </h2>
            <p
              style={{
                fontFamily: "var(--font-sans)",
                fontSize: "15px",
                color: "var(--mid)",
                lineHeight: 1.8,
              }}
            >
              Altiora builds and deploys AI agents as part of client
              engagements — automating outreach, operations, content, and
              workflow. These are tools in service of strategy, not the
              strategy itself.
            </p>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
            <Link href="/labs" className="work-link" style={{ fontSize: "13px" }}>
              Explore Altiora Labs →
            </Link>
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
        <div style={{ maxWidth: "560px", margin: "0 auto" }}>
          <h2
            style={{
              fontFamily: "var(--font-serif)",
              fontSize: "clamp(32px, 4vw, 52px)",
              fontWeight: 300,
              color: "var(--white)",
              letterSpacing: "-.02em",
              lineHeight: 1.1,
              marginBottom: "24px",
            }}
          >
            The right engagement
            <br />
            starts with understanding
            <br />
            <em>your situation.</em>
          </h2>
          <Link href="/contact" className="btn-orange-sm">
            Start a conversation →
          </Link>
        </div>
      </section>
    </>
  );
}

import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Work | Altiora",
  description:
    "Selected outcomes and case studies from Altiora engagements across expansion, execution, and change.",
};

const CASES = [
  {
    client: "Smart Meals",
    location: "Dubai, UAE",
    category: "Expansion · Execution",
    headline: "From 1.8% to 6.5% conversion. CAC down 27%.",
    body: "A D2C food brand in the UAE needed to understand why their growth had plateaued. The answer wasn't media spend — it was a positioning and funnel clarity problem. We restructured their customer journey, refined messaging for the Dubai market, and rebuilt their retention framework. Conversion tripled. Returning users grew from 12% to 38%.",
  },
  {
    client: "Pongbot",
    location: "USA",
    category: "Expansion",
    headline: "Chinese manufacturer. U.S. market entry. 9 partnerships established.",
    body: "A Chinese manufacturer of sports-tech products needed a credible path into the American consumer market. We built the brand narrative, content infrastructure, and distribution strategy from the ground up — producing 25 branded content pieces and establishing 9 strategic partnerships in the first operating phase.",
  },
  {
    client: "The Savants AI",
    location: "USA",
    category: "Execution · Change",
    headline: "Bounce rate 60%→17%. 7 platforms launched in 30 days.",
    body: "An AI platform needed to move fast — from near-zero digital presence to full market activation. We compressed their go-to-market timeline, rebuilt their positioning for a non-technical audience, and executed a cross-platform launch. Page depth engagement grew from 6% to 54%.",
  },
];

const AI_AGENTS = [
  { name: "Aria",     role: "AI Outreach Agent" },
  { name: "Nova",     role: "AI Chief of Staff" },
  { name: "Courtney", role: "Social Media Manager" },
  { name: "Phil",     role: "Invoicing Specialist" },
];

export default function WorkPage() {
  return (
    <>
      <style>{`
        .case-row {
          display: grid;
          grid-template-columns: 1fr 2fr;
          border-bottom: 1px solid var(--borderl);
        }
        .case-row:first-child { border-top: 1px solid var(--borderl); }
        .case-left {
          padding: 48px 40px 48px 0;
          border-right: 1px solid var(--borderl);
        }
        .case-right { padding: 48px 0 48px 48px; }
        .agent-tile {
          background: var(--white);
          padding: 28px 24px;
          border-top: 2px solid var(--orange);
        }
        @media (max-width: 768px) {
          .case-row { grid-template-columns: 1fr; }
          .case-left { border-right: none; padding: 32px 0 0; }
          .case-right { padding: 16px 0 32px; }
          .capability-grid { grid-template-columns: 1fr !important; }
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
            Work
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
            Results built
            <br />
            <em>on understanding.</em>
          </h1>
        </div>
      </section>

      {/* Case Studies */}
      <section style={{ padding: "80px 60px 120px", background: "var(--white)" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
          {CASES.map((c) => (
            <div key={c.client} className="case-row">
              <div className="case-left">
                <p
                  style={{
                    fontFamily: "var(--font-serif)",
                    fontSize: "24px",
                    fontWeight: 400,
                    color: "var(--navy)",
                    marginBottom: "8px",
                  }}
                >
                  {c.client}
                </p>
                <p
                  style={{
                    fontFamily: "var(--font-dm-mono), monospace",
                    fontSize: "9px",
                    letterSpacing: ".25em",
                    textTransform: "uppercase",
                    color: "var(--mid)",
                    marginBottom: "16px",
                  }}
                >
                  {c.location}
                </p>
                <p
                  style={{
                    fontFamily: "var(--font-dm-mono), monospace",
                    fontSize: "9px",
                    letterSpacing: ".2em",
                    textTransform: "uppercase",
                    color: "var(--orange)",
                  }}
                >
                  {c.category}
                </p>
              </div>
              <div className="case-right">
                <p
                  style={{
                    fontFamily: "var(--font-serif)",
                    fontSize: "20px",
                    fontWeight: 400,
                    color: "var(--navy)",
                    marginBottom: "20px",
                    lineHeight: 1.4,
                  }}
                >
                  {c.headline}
                </p>
                <p
                  style={{
                    fontFamily: "var(--font-sans)",
                    fontSize: "14px",
                    color: "var(--mid)",
                    lineHeight: 1.8,
                  }}
                >
                  {c.body}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Capabilities */}
      <section style={{ padding: "80px 60px 120px", background: "var(--cream)" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
          <div className="eyebrow" style={{ marginBottom: "48px" }}>
            Capabilities
          </div>
          <div
            className="capability-grid"
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: "80px",
              alignItems: "start",
            }}
          >
            <div>
              <h2
                style={{
                  fontFamily: "var(--font-serif)",
                  fontSize: "clamp(32px, 3.5vw, 48px)",
                  fontWeight: 300,
                  color: "var(--navy)",
                  letterSpacing: "-.02em",
                  lineHeight: 1.1,
                  marginBottom: "24px",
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
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: "2px",
              }}
            >
              {AI_AGENTS.map((agent) => (
                <div key={agent.name} className="agent-tile">
                  <p
                    style={{
                      fontFamily: "var(--font-serif)",
                      fontSize: "18px",
                      fontWeight: 400,
                      color: "var(--navy)",
                      marginBottom: "6px",
                    }}
                  >
                    {agent.name}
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
                    {agent.role}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div
            style={{
              marginTop: "48px",
              paddingTop: "32px",
              borderTop: "1px solid var(--borderl)",
            }}
          >
            <Link href="/labs" className="work-link">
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
            Ready to talk about
            <br />
            your situation?
          </h2>
          <Link href="/contact" className="btn-orange-sm">
            Start a conversation →
          </Link>
        </div>
      </section>
    </>
  );
}

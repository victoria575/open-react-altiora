import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Labs | Altiora",
  description:
    "Altiora Labs — research projects at the intersection of strategy, technology, and perception.",
};

const AGENTS = [
  { name: "Aria",     role: "AI Outreach Agent",    href: null },
  { name: "Nova",     role: "AI Chief of Staff",     href: null },
  { name: "Courtney", role: "Social Media Manager",  href: null },
  { name: "Phil",     role: "Invoicing Specialist",  href: null },
  { name: "Adelaine", role: "AI Tarot Reader",       href: "https://adelaine.vercel.app" },
];

export default function LabsPage() {
  return (
    <>
      <style>{`
        .labs-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 80px;
          align-items: center;
        }
        .agents-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
          gap: 2px;
        }
        @media (max-width: 768px) {
          .labs-grid { grid-template-columns: 1fr; gap: 48px; }
        }
      `}</style>

      {/* Header */}
      <section
        style={{
          padding: "160px 60px 80px",
          background: "var(--navy)",
          borderBottom: "1px solid var(--border)",
        }}
      >
        <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
          <p
            style={{
              display: "flex",
              alignItems: "center",
              gap: "12px",
              fontFamily: "var(--font-dm-mono), monospace",
              fontSize: "9px",
              letterSpacing: ".4em",
              textTransform: "uppercase",
              color: "rgba(255,255,255,.35)",
              marginBottom: "24px",
            }}
          >
            <span
              style={{
                display: "block",
                width: "18px",
                height: "1px",
                background: "rgba(255,255,255,.35)",
              }}
            />
            Altiora Labs
          </p>
          <h1
            style={{
              fontFamily: "var(--font-serif)",
              fontSize: "clamp(40px, 6vw, 80px)",
              fontWeight: 300,
              color: "var(--white)",
              letterSpacing: "-.03em",
              lineHeight: 1.0,
              maxWidth: "700px",
            }}
          >
            Where strategy
            <br />
            <em>meets experiment.</em>
          </h1>
          <p
            style={{
              fontFamily: "var(--font-sans)",
              fontSize: "15px",
              color: "rgba(255,255,255,.5)",
              maxWidth: "480px",
              lineHeight: 1.7,
              marginTop: "32px",
            }}
          >
            Labs is Altiora&apos;s research arm — where we explore perception,
            meaning-making, and the edges of how strategy works in practice.
            These projects are not client work. They are experiments we run
            because we are curious.
          </p>
        </div>
      </section>

      {/* sky.code */}
      <section style={{ padding: "100px 60px", background: "var(--navy)" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
          <div
            className="labs-grid"
            style={{
              paddingBottom: "80px",
              borderBottom: "1px solid var(--border)",
            }}
          >
            <div>
              <p
                style={{
                  fontFamily: "var(--font-dm-mono), monospace",
                  fontSize: "9px",
                  letterSpacing: ".35em",
                  textTransform: "uppercase",
                  color: "#b8a9d4",
                  marginBottom: "20px",
                }}
              >
                Active project
              </p>
              <h2
                style={{
                  fontFamily: "var(--font-serif)",
                  fontSize: "clamp(36px, 4vw, 56px)",
                  fontWeight: 300,
                  color: "var(--white)",
                  letterSpacing: "-.02em",
                  lineHeight: 1.1,
                  marginBottom: "24px",
                }}
              >
                sky.code
              </h2>
              <p
                style={{
                  fontFamily: "var(--font-sans)",
                  fontSize: "15px",
                  color: "rgba(255,255,255,.5)",
                  lineHeight: 1.8,
                  marginBottom: "16px",
                }}
              >
                A research project on perception and meaning-making.
                How do we construct understanding from noise?
                What does the sky actually tell us when we stop
                treating it as background?
              </p>
              <p
                style={{
                  fontFamily: "var(--font-sans)",
                  fontSize: "15px",
                  color: "rgba(255,255,255,.5)",
                  lineHeight: 1.8,
                }}
              >
                sky.code sits at the edge of phenomenology, data,
                and visual language. It informs how we think about
                customer perception, brand reading, and the gap
                between what companies say and what people actually
                receive.
              </p>
            </div>

            <div
              style={{
                background: "linear-gradient(135deg, #1a1040, #2d1b69, #0f0f2e)",
                padding: "60px 48px",
                borderTop: "1px solid rgba(184,169,212,.2)",
                position: "relative",
                overflow: "hidden",
              }}
            >
              <div
                style={{
                  position: "absolute",
                  top: "30%",
                  left: "50%",
                  transform: "translate(-50%, -50%)",
                  width: "200px",
                  height: "200px",
                  borderRadius: "50%",
                  background:
                    "radial-gradient(circle, rgba(184,169,212,.12) 0%, transparent 70%)",
                  pointerEvents: "none",
                }}
              />
              <p
                style={{
                  fontFamily: "'EB Garamond', Georgia, serif",
                  fontSize: "clamp(18px, 2.5vw, 26px)",
                  fontStyle: "italic",
                  fontWeight: 400,
                  color: "rgba(255,255,255,.8)",
                  lineHeight: 1.55,
                  marginBottom: "32px",
                  position: "relative",
                }}
              >
                &ldquo;The sky is not a surface.
                It is a state of attention.&rdquo;
              </p>
              <p
                style={{
                  fontFamily: "var(--font-dm-mono), monospace",
                  fontSize: "9px",
                  letterSpacing: ".25em",
                  textTransform: "uppercase",
                  color: "rgba(184,169,212,.5)",
                  position: "relative",
                }}
              >
                sky.code / entry 01
              </p>
            </div>
          </div>

          {/* AI Agents */}
          <div style={{ paddingTop: "80px" }}>
            <p
              style={{
                fontFamily: "var(--font-dm-mono), monospace",
                fontSize: "9px",
                letterSpacing: ".35em",
                textTransform: "uppercase",
                color: "rgba(255,255,255,.3)",
                marginBottom: "40px",
              }}
            >
              Also in labs
            </p>
            <div className="agents-grid">
              {AGENTS.map((agent) => (
                <div key={agent.name} className="labs-agent-card">
                  <p
                    style={{
                      fontFamily: "var(--font-serif)",
                      fontSize: "20px",
                      fontWeight: 400,
                      color: "var(--white)",
                      marginBottom: "6px",
                    }}
                  >
                    {agent.href ? (
                      <a
                        href={agent.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="labs-agent-link"
                      >
                        {agent.name} ↗
                      </a>
                    ) : (
                      agent.name
                    )}
                  </p>
                  <p
                    style={{
                      fontFamily: "var(--font-dm-mono), monospace",
                      fontSize: "9px",
                      letterSpacing: ".2em",
                      textTransform: "uppercase",
                      color: "rgba(255,255,255,.35)",
                    }}
                  >
                    {agent.role}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

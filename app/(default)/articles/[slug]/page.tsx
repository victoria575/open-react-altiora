import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

const ARTICLES: Record<
  string,
  { date: string; category: string; title: string; body: string }
> = {
  "what-market-entry-really-costs": {
    date: "November 2025",
    category: "Expansion",
    title: "What market entry really costs",
    body: `The spreadsheet says one thing. The market says another. Understanding the gap before you move is not caution — it's strategy.

When companies plan market entry, they tend to model the costs they can see: legal entity setup, initial marketing spend, first hires, office or distribution infrastructure. These are real costs, and they matter.

But the costs that derail market entry are almost never the ones on the model.

They are the costs of operating in a regulatory environment you didn't fully understand. The cost of a product that performed well at home but doesn't resonate locally — not because the product is wrong, but because the customer's relationship to the problem is different. The cost of a 6-month distribution delay because you chose the wrong local partner, based on who was willing to meet first.

**Understanding is not a soft precondition to strategy. It is the strategy.**

The companies that enter markets successfully share a common pattern: they spent disproportionate time before the move learning what they didn't know. Not just market size data — that's table stakes. The qualitative texture of how the market actually functions. What the competitive dynamic feels like from inside it, not from a report written in a different country.

This kind of understanding is harder to put in a deck. It doesn't compress into a bullet point. But it's the difference between a market entry that compounds and one that consumes resources for three years with nothing to show.

Before you build the entry plan, build the understanding.`,
  },
  "the-execution-gap": {
    date: "October 2025",
    category: "Execution",
    title: "The execution gap: why good strategies fail",
    body: `Strategy documents do not move companies forward. The question is never whether the strategy was right — it's whether the conditions for execution existed.

Most strategy engagements produce a document. Sometimes a good one. Occasionally an excellent one — with a clear diagnosis, a credible direction, and a coherent plan.

And then it doesn't happen.

This is so common it's become background noise in the strategy industry. The consulting firm delivers the work. The leadership team receives it enthusiastically. Six months later, the company is doing something that resembles the old way with some new language attached.

**The execution gap is not a failure of will. It is a failure of conditions.**

Three things tend to be missing when execution stalls:

First, the people responsible for implementation were not part of building the strategy. They received a conclusion without the reasoning. Conclusions without reasoning don't create ownership — they create compliance at best and quiet resistance at worst.

Second, the strategy was built for the company that was described in the brief, not the company that actually exists. Real companies have scar tissue from past failed initiatives. Existing incentive structures. Power dynamics that don't appear on the org chart. A strategy that doesn't reckon with these will lose to them.

Third, no one changed what they measured. Strategy lives or dies in what gets attention every week. If the metrics, the meetings, and the resource allocation all remain calibrated to the old direction, the new strategy has no oxygen.

Closing the execution gap requires working with the conditions, not around them.`,
  },
  "change-without-a-crisis": {
    date: "September 2025",
    category: "Change",
    title: "Change without a crisis",
    body: `Most companies wait for a forcing event before they restructure how they work. That waiting period is itself a cost.

There is a particular kind of organizational dysfunction that is entirely sustainable in the short term and quietly corrosive over time. The company is performing. Revenue is adequate. The team is functional. But the operating model that got you here was built for a smaller, simpler version of the business — and it is subtly wrong for what the company needs to be now.

Leaders know this. They feel it in the friction of decisions that take longer than they should, the duplication of effort across teams, the strategic priorities that keep getting deprioritized in favor of the urgent.

But change is uncomfortable, and there is no crisis. So the change keeps not happening.

**The forcing event arrives eventually. The question is whether you respond to it on your terms or someone else's.**

Proactive restructuring — done with care, at a moment of strength — looks very different from reactive restructuring done under pressure. The former allows you to bring your team with you, to explain the reasoning, to make the transition in a way that builds rather than erodes trust. The latter compresses everything, creates anxiety, and often sacrifices the wrong things.

The companies that handle change best are not the ones with the highest tolerance for disruption. They are the ones that have developed an honest practice of reading their own situation — not just from the outside in, but from the inside out.

That kind of honest reading is the beginning of sustainable change.`,
  },
};

export async function generateStaticParams() {
  return Object.keys(ARTICLES).map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = ARTICLES[slug];
  if (!article) return {};
  return {
    title: `${article.title} | Altiora`,
    description: article.body.substring(0, 160),
  };
}

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = ARTICLES[slug];
  if (!article) notFound();

  const paragraphs = article.body
    .split("\n\n")
    .filter(Boolean);

  return (
    <>
      <style>{`
        .article-back-link {
          font-family: var(--font-dm-mono), monospace;
          font-size: 10px;
          letter-spacing: .18em;
          text-transform: uppercase;
          color: var(--mid);
          text-decoration: none;
          transition: color .2s;
        }
        .article-back-link:hover { color: var(--orange); }
      `}</style>
      <article>
        {/* Header */}
        <section
          style={{
            padding: "160px 60px 64px",
            background: "var(--white)",
            borderBottom: "1px solid var(--borderl)",
          }}
        >
          <div style={{ maxWidth: "760px", margin: "0 auto" }}>
            <div
              style={{
                display: "flex",
                gap: "24px",
                alignItems: "center",
                marginBottom: "32px",
              }}
            >
              <span
                style={{
                  fontFamily: "var(--font-dm-mono), monospace",
                  fontSize: "9px",
                  letterSpacing: ".3em",
                  textTransform: "uppercase",
                  color: "var(--orange)",
                }}
              >
                {article.category}
              </span>
              <span
                style={{
                  fontFamily: "var(--font-dm-mono), monospace",
                  fontSize: "9px",
                  letterSpacing: ".2em",
                  color: "var(--mid)",
                }}
              >
                {article.date}
              </span>
            </div>
            <h1
              style={{
                fontFamily: "var(--font-serif)",
                fontSize: "clamp(36px, 5vw, 64px)",
                fontWeight: 300,
                color: "var(--navy)",
                letterSpacing: "-.03em",
                lineHeight: 1.05,
              }}
            >
              {article.title}
            </h1>
          </div>
        </section>

        {/* Body */}
        <section
          style={{
            padding: "80px 60px 120px",
            background: "var(--white)",
          }}
        >
          <div style={{ maxWidth: "680px", margin: "0 auto" }}>
            {paragraphs.map((para, i) => {
              if (para.startsWith("**") && para.endsWith("**")) {
                return (
                  <p
                    key={i}
                    style={{
                      fontFamily: "var(--font-serif)",
                      fontSize: "20px",
                      fontStyle: "italic",
                      color: "var(--navy)",
                      lineHeight: 1.5,
                      marginBottom: "28px",
                      borderLeft: "3px solid var(--orange)",
                      paddingLeft: "24px",
                    }}
                  >
                    {para.replace(/\*\*/g, "")}
                  </p>
                );
              }
              return (
                <p
                  key={i}
                  style={{
                    fontFamily: "var(--font-sans)",
                    fontSize: "16px",
                    color: "rgba(15,21,53,0.75)",
                    lineHeight: 1.85,
                    marginBottom: "24px",
                  }}
                >
                  {para}
                </p>
              );
            })}

            {/* Back link */}
            <div
              style={{
                marginTop: "64px",
                paddingTop: "40px",
                borderTop: "1px solid var(--borderl)",
              }}
            >
              <Link href="/articles" className="article-back-link">
                ← All articles
              </Link>
            </div>
          </div>
        </section>
      </article>
    </>
  );
}

import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Articles | Altiora",
  description:
    "Thinking on expansion, execution, and change from Altiora Group.",
};

const ARTICLES = [
  {
    slug: "what-market-entry-really-costs",
    date: "2025-11",
    category: "Expansion",
    title: "What market entry really costs",
    excerpt:
      "The spreadsheet says one thing. The market says another. Understanding the gap before you move is not caution — it's strategy.",
  },
  {
    slug: "the-execution-gap",
    date: "2025-10",
    category: "Execution",
    title: "The execution gap: why good strategies fail",
    excerpt:
      "Strategy documents do not move companies forward. The question is never whether the strategy was right — it's whether the conditions for execution existed.",
  },
  {
    slug: "change-without-a-crisis",
    date: "2025-09",
    category: "Change",
    title: "Change without a crisis",
    excerpt:
      "Most companies wait for a forcing event before they restructure how they work. That waiting period is itself a cost.",
  },
];

const CATEGORY_COLOR: Record<string, string> = {
  Expansion: "var(--orange)",
  Execution: "var(--gold)",
  Change:    "var(--mid)",
};

export default function ArticlesPage() {
  return (
    <>
      <style>{`
        .article-row-first { border-top: 1px solid var(--borderl); }
        @media (max-width: 768px) {
          .article-row { grid-template-columns: 1fr !important; }
          .article-row > div:first-child { padding-right: 0 !important; padding-bottom: 8px; }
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
            Articles
          </div>
          <h1
            style={{
              fontFamily: "var(--font-serif)",
              fontSize: "clamp(40px, 6vw, 80px)",
              fontWeight: 300,
              color: "var(--navy)",
              letterSpacing: "-.03em",
              lineHeight: 1.0,
              maxWidth: "640px",
            }}
          >
            Thinking
            <br />
            <em>out loud.</em>
          </h1>
        </div>
      </section>

      {/* Article list */}
      <section
        style={{
          padding: "80px 60px 120px",
          background: "var(--white)",
        }}
      >
        <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
          {ARTICLES.map((article, i) => (
            <Link
              key={article.slug}
              href={`/articles/${article.slug}`}
              className={`article-row${i === 0 ? " article-row-first" : ""}`}
              style={{
                display: "grid",
                gridTemplateColumns: "160px 1fr",
                gap: "0",
                borderBottom: "1px solid var(--borderl)",
                padding: "48px 0",
                textDecoration: "none",
              }}
            >
              <div style={{ paddingRight: "40px" }}>
                <p
                  style={{
                    fontFamily: "var(--font-dm-mono), monospace",
                    fontSize: "9px",
                    letterSpacing: ".25em",
                    textTransform: "uppercase",
                    color: "var(--mid)",
                    marginBottom: "8px",
                  }}
                >
                  {article.date}
                </p>
                <p
                  style={{
                    fontFamily: "var(--font-dm-mono), monospace",
                    fontSize: "9px",
                    letterSpacing: ".25em",
                    textTransform: "uppercase",
                    color: CATEGORY_COLOR[article.category] ?? "var(--mid)",
                  }}
                >
                  {article.category}
                </p>
              </div>
              <div>
                <h2
                  style={{
                    fontFamily: "var(--font-serif)",
                    fontSize: "clamp(20px, 2.5vw, 30px)",
                    fontWeight: 400,
                    color: "var(--navy)",
                    letterSpacing: "-.01em",
                    lineHeight: 1.2,
                    marginBottom: "12px",
                  }}
                >
                  {article.title}
                </h2>
                <p
                  style={{
                    fontFamily: "var(--font-sans)",
                    fontSize: "14px",
                    color: "var(--mid)",
                    lineHeight: 1.7,
                  }}
                >
                  {article.excerpt}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}

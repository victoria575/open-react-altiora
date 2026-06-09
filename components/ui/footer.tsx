import Link from "next/link";

export default function Footer() {
  return (
    <>
      <style>{`
        .footer-root {
          background: var(--navy);
          padding: 64px 60px 40px;
        }
        .footer-inner { max-width: 1200px; margin: 0 auto; }
        .footer-top {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          flex-wrap: wrap;
          gap: 40px;
          padding-bottom: 48px;
          border-bottom: 1px solid var(--border);
          margin-bottom: 32px;
        }
        .footer-nav-cols { display: flex; gap: 60px; flex-wrap: wrap; }
        .footer-col-title {
          font-family: var(--font-dm-mono), monospace;
          font-size: 9px;
          letter-spacing: .3em;
          text-transform: uppercase;
          color: rgba(255,255,255,.3);
          margin-bottom: 16px;
        }
        .footer-col-list {
          list-style: none;
          padding: 0;
          margin: 0;
          display: flex;
          flex-direction: column;
          gap: 10px;
        }
        .footer-link {
          font-family: var(--font-dm-sans), sans-serif;
          font-size: 13px;
          color: rgba(255,255,255,.5);
          text-decoration: none;
          transition: color .2s;
        }
        .footer-link:hover { color: var(--white); }
        .footer-bottom {
          display: flex;
          justify-content: space-between;
          align-items: center;
          flex-wrap: wrap;
          gap: 12px;
        }
        .footer-copy {
          font-family: var(--font-dm-mono), monospace;
          font-size: 10px;
          letter-spacing: .12em;
          color: rgba(255,255,255,.3);
        }
        .footer-privacy {
          font-family: var(--font-dm-mono), monospace;
          font-size: 10px;
          letter-spacing: .12em;
          color: rgba(255,255,255,.3);
          text-decoration: none;
          transition: color .2s;
        }
        .footer-privacy:hover { color: rgba(255,255,255,.6); }
        .footer-brand {
          font-family: var(--font-dm-sans), sans-serif;
          font-size: 13px;
          font-weight: 500;
          letter-spacing: .18em;
          text-transform: uppercase;
          color: var(--white);
          text-decoration: none;
          display: inline-block;
          margin-bottom: 16px;
        }
        .footer-tagline {
          font-family: var(--font-dm-sans), sans-serif;
          font-size: 13px;
          color: rgba(255,255,255,.4);
          max-width: 240px;
          line-height: 1.6;
        }
        .footer-locations {
          font-family: var(--font-dm-mono), monospace;
          font-size: 10px;
          letter-spacing: .12em;
          color: rgba(255,255,255,.25);
          margin-top: 16px;
        }
        @media (max-width: 768px) {
          .footer-root { padding: 48px 24px 32px !important; }
          .footer-top { flex-direction: column; }
        }
      `}</style>

      <footer className="footer-root">
        <div className="footer-inner">
          <div className="footer-top">
            {/* Brand */}
            <div>
              <Link href="/" className="footer-brand">Altiora</Link>
              <p className="footer-tagline">
                Sustainable growth starts with understanding.
              </p>
              <p className="footer-locations">
                Los Angeles · Miami · New York
              </p>
            </div>

            {/* Nav columns */}
            <div className="footer-nav-cols">
              <div>
                <p className="footer-col-title">Company</p>
                <ul className="footer-col-list">
                  {[
                    { label: "Services", href: "/services" },
                    { label: "About",    href: "/about" },
                    { label: "Articles", href: "/articles" },
                    { label: "Labs",     href: "/labs" },
                  ].map((link) => (
                    <li key={link.href}>
                      <Link href={link.href} className="footer-link">
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <p className="footer-col-title">Contact</p>
                <ul className="footer-col-list">
                  <li>
                    <Link href="/contact" className="footer-link">
                      Get in touch
                    </Link>
                  </li>
                  <li>
                    <a
                      href="mailto:victoria@vectoramedia.com"
                      className="footer-link"
                    >
                      victoria@vectoramedia.com
                    </a>
                  </li>
                  <li>
                    <a
                      href="https://vectoramedia.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="footer-link"
                    >
                      Vectora Media ↗
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div className="footer-bottom">
            <span className="footer-copy">
              © {new Date().getFullYear()} Altiora Group. All rights reserved.
            </span>
            <Link href="/privacy-policy" className="footer-privacy">
              Privacy Policy
            </Link>
          </div>
        </div>
      </footer>
    </>
  );
}

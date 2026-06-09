"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";

const NAV_LINKS = [
  { label: "Services", href: "/services" },
  { label: "About",    href: "/about" },
  { label: "Articles", href: "/articles" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);

  return (
    <>
      <nav
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          zIndex: 500,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          padding: scrolled ? "14px 60px" : "24px 60px",
          background: scrolled ? "rgba(250,250,248,0.97)" : "transparent",
          backdropFilter: scrolled ? "blur(12px)" : "none",
          boxShadow: scrolled ? "0 1px 0 var(--borderl)" : "none",
          transition: "padding .3s, background .3s, box-shadow .3s",
        }}
        aria-label="Main navigation"
      >
        {/* Logo */}
        <Link
          href="/"
          style={{
            display: "flex",
            alignItems: "center",
            gap: "10px",
            textDecoration: "none",
          }}
          aria-label="Altiora home"
        >
          <span
            style={{
              fontFamily: "var(--font-dm-sans), sans-serif",
              fontSize: "13px",
              fontWeight: 500,
              letterSpacing: ".18em",
              textTransform: "uppercase",
              color: menuOpen ? "var(--white)" : "var(--navy)",
            }}
          >
            Altiora
          </span>
        </Link>

        {/* Desktop nav */}
        <ul
          style={{
            display: "flex",
            alignItems: "center",
            gap: "40px",
            listStyle: "none",
            margin: 0,
            padding: 0,
          }}
          className="nav-desktop"
        >
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                style={{
                  fontFamily: "var(--font-dm-sans), sans-serif",
                  fontSize: "13px",
                  fontWeight: 400,
                  letterSpacing: ".04em",
                  color:
                    pathname === link.href
                      ? "var(--orange)"
                      : "var(--navy)",
                  textDecoration: "none",
                  transition: "color .2s",
                }}
              >
                {link.label}
              </Link>
            </li>
          ))}
          <li>
            <Link
              href="/contact"
              style={{
                fontFamily: "var(--font-dm-mono), monospace",
                fontSize: "10px",
                letterSpacing: ".18em",
                textTransform: "uppercase",
                color: "var(--white)",
                background: "var(--orange)",
                padding: "10px 20px",
                textDecoration: "none",
                transition: "opacity .2s",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.opacity = ".85")}
              onMouseLeave={(e) => (e.currentTarget.style.opacity = "1")}
            >
              Contact →
            </Link>
          </li>
        </ul>

        {/* Mobile hamburger */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          className="nav-mobile-toggle"
          style={{
            background: "none",
            border: "none",
            padding: "8px",
            display: "none",
            flexDirection: "column",
            gap: "5px",
            cursor: "none",
            zIndex: 600,
          }}
        >
          <span
            style={{
              display: "block",
              width: "22px",
              height: "1px",
              background: menuOpen ? "var(--white)" : "var(--navy)",
              transform: menuOpen ? "translateY(6px) rotate(45deg)" : "none",
              transition: "transform .25s, background .25s",
            }}
          />
          <span
            style={{
              display: "block",
              width: "22px",
              height: "1px",
              background: menuOpen ? "var(--white)" : "var(--navy)",
              opacity: menuOpen ? 0 : 1,
              transition: "opacity .25s, background .25s",
            }}
          />
          <span
            style={{
              display: "block",
              width: "22px",
              height: "1px",
              background: menuOpen ? "var(--white)" : "var(--navy)",
              transform: menuOpen ? "translateY(-6px) rotate(-45deg)" : "none",
              transition: "transform .25s, background .25s",
            }}
          />
        </button>
      </nav>

      {/* Mobile menu overlay */}
      {menuOpen && (
        <div
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 490,
            background: "var(--navy)",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            padding: "60px 40px",
          }}
          aria-modal="true"
          role="dialog"
        >
          <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
            {NAV_LINKS.map((link) => (
              <li key={link.href} style={{ marginBottom: "32px" }}>
                <Link
                  href={link.href}
                  style={{
                    fontFamily: "var(--font-serif)",
                    fontSize: "clamp(36px, 8vw, 56px)",
                    fontWeight: 300,
                    color: "var(--white)",
                    textDecoration: "none",
                    letterSpacing: "-.02em",
                    lineHeight: 1.1,
                    display: "block",
                    transition: "color .2s",
                  }}
                  onMouseEnter={(e) =>
                    (e.currentTarget.style.color = "var(--orange)")
                  }
                  onMouseLeave={(e) =>
                    (e.currentTarget.style.color = "var(--white)")
                  }
                >
                  {link.label}
                </Link>
              </li>
            ))}
            <li>
              <Link
                href="/contact"
                style={{
                  fontFamily: "var(--font-serif)",
                  fontSize: "clamp(36px, 8vw, 56px)",
                  fontWeight: 300,
                  color: "var(--orange)",
                  textDecoration: "none",
                  letterSpacing: "-.02em",
                  lineHeight: 1.1,
                  display: "block",
                }}
              >
                Contact →
              </Link>
            </li>
          </ul>
          <div
            style={{
              position: "absolute",
              bottom: "40px",
              left: "40px",
              right: "40px",
              borderTop: "1px solid var(--border)",
              paddingTop: "24px",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <span
              style={{
                fontFamily: "var(--font-dm-mono), monospace",
                fontSize: "10px",
                letterSpacing: ".12em",
                color: "rgba(255,255,255,.35)",
              }}
            >
              Los Angeles · Miami · New York
            </span>
          </div>
        </div>
      )}

      <style>{`
        @media (max-width: 768px) {
          .nav-desktop { display: none !important; }
          .nav-mobile-toggle { display: flex !important; }
          nav { padding: 16px 24px !important; }
        }
      `}</style>
    </>
  );
}

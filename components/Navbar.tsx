"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Menu,
  X,
  Phone,
  ChevronDown,
  Scissors,
  Trash2,
  TreeDeciduous,
  Leaf,
  Snowflake,
  Wrench,
} from "lucide-react";

const services = [
  { href: "/services/lawn-care", label: "Lawn Care", icon: Scissors },
  { href: "/services/debris-removal", label: "Debris Removal", icon: Trash2 },
  { href: "/services/tree-trimming", label: "Small Tree Trimming", icon: TreeDeciduous },
  { href: "/services/seasonal-cleanups", label: "Seasonal Cleanups", icon: Leaf },
  { href: "/services/snow-removal", label: "Snow Removal", icon: Snowflake },
  { href: "/services/general-yard-care", label: "General Yard Care", icon: Wrench },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setServicesOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const linkStyle: React.CSSProperties = {
    fontSize: "15px",
    fontWeight: 500,
    color: "#F7F3EA",
    padding: "8px 4px",
    transition: "color 0.2s",
    textShadow: scrolled ? "none" : "0 1px 4px rgba(0,0,0,0.25)",
  };

  return (
    <>
      <nav
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          zIndex: 100,
          background: scrolled ? "rgba(11, 31, 58, 0.94)" : "transparent",
          backdropFilter: scrolled ? "blur(14px)" : "none",
          borderBottom: scrolled ? "1px solid rgba(199, 163, 82, 0.28)" : "1px solid transparent",
          transition: "all 0.3s ease",
        }}
      >
        <div
          style={{
            maxWidth: 1280,
            margin: "0 auto",
            padding: "0 24px",
            height: 80,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 24,
          }}
        >
          {/* Logo */}
          <Link
            href="/"
            style={{
              display: "flex",
              alignItems: "center",
              gap: 12,
              flexShrink: 0,
            }}
          >
            {/* Patriot shield mark */}
            <span
              style={{
                position: "relative",
                width: 46,
                height: 54,
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                background: "linear-gradient(180deg, #14315E 0%, #0B1F3A 60%, #050E1F 100%)",
                border: "1.5px solid #C7A352",
                borderRadius: "6px 6px 20px 20px / 6px 6px 24px 24px",
                boxShadow: scrolled
                  ? "0 4px 10px rgba(11,31,58,0.4)"
                  : "0 4px 14px rgba(0,0,0,0.5), 0 0 0 1px rgba(199,163,82,0.4)",
                flexShrink: 0,
              }}
            >
              <svg width="22" height="22" viewBox="0 0 24 24" fill="#C7A352" stroke="#C7A352" strokeWidth="0.4" aria-hidden>
                <polygon points="12 2 14.6 8.4 21.5 8.9 16.2 13.3 17.9 20 12 16.4 6.1 20 7.8 13.3 2.5 8.9 9.4 8.4" />
              </svg>
              <span style={{ position: "absolute", left: 4, right: 4, bottom: 4, height: 2, background: "#B0373D", borderRadius: 1 }} />
            </span>
            <div style={{ display: "flex", flexDirection: "column", lineHeight: 1 }}>
              <span
                style={{
                  fontSize: 20,
                  fontWeight: 800,
                  letterSpacing: "0.04em",
                  color: "#F7F3EA",
                  textShadow: scrolled ? "none" : "0 1px 4px rgba(0,0,0,0.35)",
                }}
              >
                PATRIOT
              </span>
              <span
                style={{
                  fontSize: 10,
                  fontWeight: 700,
                  letterSpacing: "0.32em",
                  color: "#C7A352",
                  marginTop: 4,
                  textShadow: scrolled ? "none" : "0 1px 3px rgba(0,0,0,0.35)",
                }}
              >
                LAWN CARE · WI
              </span>
            </div>
          </Link>

          {/* Center nav — desktop */}
          <div
            className="nav-center"
            style={{
              display: "flex",
              alignItems: "center",
              gap: 32,
            }}
          >
            <Link href="/" style={linkStyle}>Home</Link>
            <div
              style={{ position: "relative" }}
              onMouseEnter={() => setServicesOpen(true)}
              onMouseLeave={() => setServicesOpen(false)}
            >
              <button
                style={{
                  ...linkStyle,
                  display: "flex",
                  alignItems: "center",
                  gap: 4,
                  cursor: "pointer",
                }}
              >
                Services
                <ChevronDown size={14} />
              </button>
              {servicesOpen && (
                <div
                  style={{
                    position: "absolute",
                    top: "100%",
                    left: "50%",
                    transform: "translateX(-50%)",
                    marginTop: 8,
                    background: "#F7F3EA",
                    borderRadius: 16,
                    boxShadow: "0 24px 48px rgba(5, 14, 31, 0.16)",
                    padding: 12,
                    minWidth: 320,
                    border: "1px solid #D8CDB1",
                    animation: "fadeInUp 0.2s ease forwards",
                  }}
                >
                  {services.map((s) => {
                    const Icon = s.icon;
                    return (
                      <Link
                        key={s.href}
                        href={s.href}
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: 12,
                          padding: "12px 14px",
                          borderRadius: 10,
                          color: "#0E1624",
                          fontSize: 14,
                          fontWeight: 500,
                          transition: "background 0.2s",
                        }}
                        onMouseEnter={(e) => (e.currentTarget.style.background = "#EFE8D6")}
                        onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}
                      >
                        <span
                          style={{
                            width: 36,
                            height: 36,
                            borderRadius: 8,
                            background: "#F4EBC8",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            color: "#0B1F3A",
                          }}
                        >
                          <Icon size={18} />
                        </span>
                        {s.label}
                      </Link>
                    );
                  })}
                  <div style={{ height: 1, background: "#D8CDB1", margin: "8px 0" }} />
                  <Link
                    href="/services"
                    style={{
                      display: "block",
                      padding: "10px 14px",
                      fontSize: 13,
                      fontWeight: 700,
                      color: "#0B1F3A",
                      letterSpacing: "0.05em",
                    }}
                  >
                    VIEW ALL SERVICES →
                  </Link>
                </div>
              )}
            </div>
            <Link href="/about" style={linkStyle}>About</Link>
            <Link href="/service-areas" style={linkStyle}>Service Areas</Link>
            <Link href="/contact" style={linkStyle}>Contact</Link>
          </div>

          {/* Right — phone + CTA */}
          <div
            className="nav-right"
            style={{
              display: "flex",
              alignItems: "center",
              gap: 16,
              flexShrink: 0,
            }}
          >
            <a
              href="tel:+17158176026"
              style={{
                display: "flex",
                alignItems: "center",
                gap: 6,
                fontSize: 14,
                fontWeight: 700,
                color: "#E6C97C",
                textShadow: "0 1px 4px rgba(0,0,0,0.35)",
              }}
            >
              <Phone size={16} />
              (715) 817-6026
            </a>
            <Link href="/quote" className="btn btn-accent">
              Free Quote
            </Link>
          </div>

          {/* Mobile hamburger */}
          <button
            className="nav-hamburger"
            aria-label="Menu"
            onClick={() => setMobileOpen(true)}
            style={{
              display: "none",
              padding: 10,
              borderRadius: 10,
              background: scrolled ? "rgba(201,167,60,0.18)" : "rgba(255,255,255,0.16)",
              color: "#F7F3EA",
              border: "1px solid rgba(232, 197, 103, 0.32)",
              backdropFilter: "blur(8px)",
            }}
          >
            <Menu size={22} />
          </button>
        </div>
      </nav>

      {/* Mobile drawer */}
      <div
        style={{
          position: "fixed",
          inset: 0,
          zIndex: 200,
          pointerEvents: mobileOpen ? "auto" : "none",
        }}
      >
        <div
          onClick={() => setMobileOpen(false)}
          style={{
            position: "absolute",
            inset: 0,
            background: "rgba(5, 14, 31, 0.6)",
            opacity: mobileOpen ? 1 : 0,
            transition: "opacity 0.3s",
            backdropFilter: mobileOpen ? "blur(4px)" : "none",
          }}
        />
        <aside
          style={{
            position: "absolute",
            top: 0,
            right: 0,
            bottom: 0,
            width: "min(360px, 90vw)",
            background: "#F7F3EA",
            transform: mobileOpen ? "translateX(0)" : "translateX(100%)",
            transition: "transform 0.35s cubic-bezier(0.4, 0, 0.2, 1)",
            display: "flex",
            flexDirection: "column",
            overflow: "auto",
          }}
        >
          <div
            style={{
              padding: 24,
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              borderBottom: "1px solid #D8CDB1",
            }}
          >
            <Link href="/" style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <span
                style={{
                  width: 42,
                  height: 50,
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  background: "linear-gradient(180deg, #14315E 0%, #0B1F3A 60%, #050E1F 100%)",
                  border: "1.5px solid #C7A352",
                  borderRadius: "6px 6px 20px 20px / 6px 6px 24px 24px",
                  flexShrink: 0,
                }}
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="#C7A352" aria-hidden>
                  <polygon points="12 2 14.6 8.4 21.5 8.9 16.2 13.3 17.9 20 12 16.4 6.1 20 7.8 13.3 2.5 8.9 9.4 8.4" />
                </svg>
              </span>
              <div style={{ display: "flex", flexDirection: "column", lineHeight: 1 }}>
                <span style={{ fontSize: 18, fontWeight: 800, letterSpacing: "0.04em", color: "#0E1624" }}>PATRIOT</span>
                <span style={{ fontSize: 9, fontWeight: 700, letterSpacing: "0.3em", color: "#0B1F3A", marginTop: 3 }}>LAWN CARE</span>
              </div>
            </Link>
            <button
              aria-label="Close menu"
              onClick={() => setMobileOpen(false)}
              style={{
                padding: 8,
                borderRadius: 8,
                background: "#EFE8D6",
              }}
            >
              <X size={20} />
            </button>
          </div>

          <div style={{ padding: 16, display: "flex", flexDirection: "column", gap: 4 }}>
            <Link href="/" style={mobileLink}>Home</Link>
            <div style={{ padding: "14px 16px 8px", fontSize: 11, fontWeight: 700, letterSpacing: "0.15em", color: "#7B8699" }}>
              SERVICES
            </div>
            {services.map((s) => {
              const Icon = s.icon;
              return (
                <Link
                  key={s.href}
                  href={s.href}
                  style={{
                    ...mobileLink,
                    display: "flex",
                    alignItems: "center",
                    gap: 12,
                    fontSize: 15,
                  }}
                >
                  <span
                    style={{
                      width: 32,
                      height: 32,
                      borderRadius: 8,
                      background: "#F4EBC8",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      color: "#0B1F3A",
                    }}
                  >
                    <Icon size={16} />
                  </span>
                  {s.label}
                </Link>
              );
            })}
            <div style={{ height: 1, background: "#D8CDB1", margin: "12px 0" }} />
            <Link href="/about" style={mobileLink}>About</Link>
            <Link href="/service-areas" style={mobileLink}>Service Areas</Link>
            <Link href="/contact" style={mobileLink}>Contact</Link>
          </div>

          <div
            style={{
              marginTop: "auto",
              padding: 24,
              borderTop: "1px solid #D8CDB1",
              display: "flex",
              flexDirection: "column",
              gap: 10,
            }}
          >
            <a href="tel:+17158176026" className="btn btn-primary" style={{ width: "100%" }}>
              <Phone size={16} /> (715) 817-6026
            </a>
            <Link href="/quote" className="btn btn-accent" style={{ width: "100%" }}>
              Get Free Quote
            </Link>
          </div>
        </aside>
      </div>

      <style>{`
        @media (max-width: 1024px) {
          .nav-center { display: none !important; }
          .nav-right > a, .nav-right > [href="/quote"] { display: none !important; }
          .nav-hamburger { display: inline-flex !important; }
        }
      `}</style>
    </>
  );
}

const mobileLink: React.CSSProperties = {
  padding: "14px 16px",
  borderRadius: 10,
  fontSize: 16,
  fontWeight: 500,
  color: "#0E1624",
};

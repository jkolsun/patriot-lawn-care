import Link from "next/link";
import { Phone, Mail, MapPin, Clock } from "lucide-react";
import { Facebook, Instagram } from "./ui/SocialIcons";

const serviceAreas = [
  "Superior", "Duluth", "South Range", "Hermantown", "Proctor", "Oliver",
  "Poplar", "Lake Nebagamon", "Solon Springs", "Iron River", "Maple", "Bennett",
  "Gordon",
];

const services = [
  { href: "/services/lawn-care", label: "Lawn Care" },
  { href: "/services/debris-removal", label: "Debris Removal" },
  { href: "/services/tree-trimming", label: "Small Tree Trimming" },
  { href: "/services/seasonal-cleanups", label: "Seasonal Cleanups" },
  { href: "/services/snow-removal", label: "Snow Removal" },
  { href: "/services/general-yard-care", label: "General Yard Care" },
];

const quickLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/service-areas", label: "Service Areas" },
  { href: "/contact", label: "Contact" },
  { href: "/quote", label: "Free Quote" },
];

export default function Footer() {
  return (
    <footer
      style={{
        background: "#0E1624",
        color: "#FFFFFF",
        paddingTop: 96,
        paddingBottom: 32,
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Accent glow */}
      <div
        style={{
          position: "absolute",
          top: -200,
          right: -200,
          width: 500,
          height: 500,
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(199, 163, 82, 0.18) 0%, transparent 70%)",
          pointerEvents: "none",
        }}
      />

      <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 24px", position: "relative" }}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1.4fr 1fr 1fr 1.2fr",
            gap: 56,
            marginBottom: 72,
          }}
          className="footer-grid"
        >
          {/* Brand */}
          <div>
            <Link href="/" style={{ display: "inline-flex", alignItems: "center", gap: 14, marginBottom: 20 }}>
              <span
                style={{
                  width: 60,
                  height: 72,
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  background: "linear-gradient(180deg, #14315E 0%, #0B1F3A 60%, #050E1F 100%)",
                  border: "2px solid #C7A352",
                  borderRadius: "8px 8px 28px 28px / 8px 8px 32px 32px",
                  flexShrink: 0,
                  boxShadow: "0 6px 18px rgba(0,0,0,0.3)",
                }}
              >
                <svg width="30" height="30" viewBox="0 0 24 24" fill="#C7A352" aria-hidden>
                  <polygon points="12 2 14.6 8.4 21.5 8.9 16.2 13.3 17.9 20 12 16.4 6.1 20 7.8 13.3 2.5 8.9 9.4 8.4" />
                </svg>
              </span>
              <div style={{ display: "flex", flexDirection: "column", lineHeight: 1 }}>
                <span style={{ fontSize: 22, fontWeight: 800, letterSpacing: "0.04em", color: "#F7F3EA" }}>PATRIOT</span>
                <span style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.32em", color: "#C7A352", marginTop: 4 }}>
                  LAWN CARE · SUPERIOR WI
                </span>
              </div>
            </Link>
            <p style={{ color: "#A4ADBE", fontSize: 14, lineHeight: 1.7, marginBottom: 24 }}>
              Owner-operated lawn care serving Superior and the Twin Ports. James and his crew keep yards
              sharp, debris clear, and small trees healthy through every Wisconsin season.
            </p>
            <div style={{ display: "flex", gap: 10 }}>
              <a
                href="tel:+17158176026"
                aria-label="Call"
                style={socialStyle}
              >
                <Facebook size={18} />
              </a>
              <a
                href="tel:+17158176026"
                aria-label="Call"
                style={socialStyle}
              >
                <Instagram size={18} />
              </a>
            </div>
          </div>

          {/* Services */}
          <div>
            <div style={colHeading}>Services</div>
            <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: 10 }}>
              {services.map((s) => (
                <li key={s.href}>
                  <Link href={s.href} style={linkStyle}>
                    {s.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <div style={colHeading}>Company</div>
            <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: 10 }}>
              {quickLinks.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} style={linkStyle}>
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <div style={colHeading}>Get In Touch</div>
            <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              <a
                href="tel:+17158176026"
                style={{ display: "flex", gap: 12, alignItems: "flex-start", color: "#D8CDB1", fontSize: 14 }}
              >
                <Phone size={18} style={{ color: "#E6C97C", flexShrink: 0, marginTop: 2 }} />
                <div>
                  <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.1em", color: "#7B8699" }}>
                    CALL
                  </div>
                  <div style={{ fontWeight: 600 }}>(715) 817-6026</div>
                </div>
              </a>
              <a
                href="mailto:james@patriotlawncarewi.com"
                style={{ display: "flex", gap: 12, alignItems: "flex-start", color: "#D8CDB1", fontSize: 14 }}
              >
                <Mail size={18} style={{ color: "#E6C97C", flexShrink: 0, marginTop: 2 }} />
                <div>
                  <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.1em", color: "#7B8699" }}>
                    EMAIL
                  </div>
                  <div style={{ wordBreak: "break-all" }}>james@patriotlawncarewi.com</div>
                </div>
              </a>
              <div style={{ display: "flex", gap: 12, alignItems: "flex-start", color: "#D8CDB1", fontSize: 14 }}>
                <MapPin size={18} style={{ color: "#E6C97C", flexShrink: 0, marginTop: 2 }} />
                <div>
                  <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.1em", color: "#7B8699" }}>
                    SERVICE AREA
                  </div>
                  <div>Superior &amp; Douglas County, WI</div>
                </div>
              </div>
              <div style={{ display: "flex", gap: 12, alignItems: "flex-start", color: "#D8CDB1", fontSize: 14 }}>
                <Clock size={18} style={{ color: "#E6C97C", flexShrink: 0, marginTop: 2 }} />
                <div>
                  <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.1em", color: "#7B8699" }}>
                    HOURS
                  </div>
                  <div>Mon – Sat · 7am – 7pm</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Service areas band */}
        <div
          style={{
            borderTop: "1px solid rgba(255,255,255,0.08)",
            borderBottom: "1px solid rgba(255,255,255,0.08)",
            padding: "28px 0",
            marginBottom: 28,
          }}
        >
          <div
            style={{
              fontSize: 11,
              fontWeight: 700,
              letterSpacing: "0.2em",
              color: "#E6C97C",
              marginBottom: 14,
            }}
          >
            SERVING THE TWIN PORTS · DOUGLAS COUNTY, WI
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
            {serviceAreas.map((area) => (
              <span
                key={area}
                style={{
                  padding: "6px 14px",
                  fontSize: 13,
                  fontWeight: 500,
                  color: "#D8CDB1",
                  border: "1px solid rgba(230, 201, 124, 0.25)",
                  borderRadius: 999,
                  background: "rgba(199, 163, 82, 0.06)",
                }}
              >
                {area}, UT
              </span>
            ))}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            color: "#5A6476",
            fontSize: 13,
            flexWrap: "wrap",
            gap: 16,
          }}
        >
          <div>
            © {new Date().getFullYear()} Patriot Lawn Care. All rights reserved.
          </div>
          <div>
            Proudly family-owned · Licensed &amp; insured · Superior, Wisconsin
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .footer-grid {
            grid-template-columns: 1fr 1fr !important;
            gap: 40px !important;
          }
        }
        @media (max-width: 560px) {
          .footer-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </footer>
  );
}

const colHeading: React.CSSProperties = {
  fontSize: 12,
  fontWeight: 800,
  letterSpacing: "0.2em",
  color: "#FFFFFF",
  marginBottom: 20,
  textTransform: "uppercase",
};

const linkStyle: React.CSSProperties = {
  color: "#7B8699",
  fontSize: 14,
  transition: "color 0.2s",
};

const socialStyle: React.CSSProperties = {
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center",
  width: 40,
  height: 40,
  borderRadius: 10,
  background: "rgba(255,255,255,0.06)",
  color: "#FFFFFF",
  border: "1px solid rgba(255,255,255,0.1)",
  transition: "all 0.2s",
};

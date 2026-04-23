import type { Metadata } from "next";
import Link from "next/link";
import {
  Scissors,
  Trash2,
  TreeDeciduous,
  Leaf,
  Snowflake,
  Wrench,
  ArrowRight,
  Phone,
} from "lucide-react";
import ScrollReveal from "@/components/ui/ScrollReveal";

export const metadata: Metadata = {
  title: "Services — Patriot Lawn Care | Superior, WI",
  description:
    "Owner-operated lawn care in Superior, WI: weekly mowing, debris removal, small tree trimming, seasonal cleanups, snow removal, and general yard work. Call (715) 817-6026.",
};

const services = [
  {
    icon: Scissors,
    title: "Lawn Care",
    desc: "Weekly or bi-weekly mowing, trimming, edging, and clean blow-off. Sharp stripes every visit.",
    href: "/services/lawn-care",
    image: "https://images.unsplash.com/photo-1601551818017-8b34a82ef4dd?w=1200&q=85",
  },
  {
    icon: Trash2,
    title: "Debris Removal",
    desc: "Branches, storm drop, leaves, old project materials — hauled off fast. Per-load pricing.",
    href: "/services/debris-removal",
    image: "https://images.unsplash.com/photo-1542838132-92c53300491e?w=1200&q=85",
  },
  {
    icon: TreeDeciduous,
    title: "Small Tree Trimming",
    desc: "Small trees and shrubs trimmed clean. Canopies shaped, dead wood removed, mess hauled.",
    href: "/services/tree-trimming",
    image: "https://images.unsplash.com/photo-1523712999610-f77fbcfc3843?w=1200&q=85",
  },
  {
    icon: Leaf,
    title: "Seasonal Cleanups",
    desc: "Spring wake-ups and fall leaf haul-outs. Full yard reset in a single visit.",
    href: "/services/seasonal-cleanups",
    image: "https://images.unsplash.com/photo-1634316888962-75074307f81c?w=1200&q=85",
  },
  {
    icon: Snowflake,
    title: "Snow Removal",
    desc: "Reliable driveway and walkway clearing after Superior snow events. Priority early-morning route.",
    href: "/services/snow-removal",
    image: "https://images.unsplash.com/photo-1612892483236-52d32a0e0ac1?w=1200&q=85",
  },
  {
    icon: Wrench,
    title: "General Yard Care",
    desc: "Odd jobs, light hauling, touch-ups, one-off tasks. The stuff you've been meaning to get to.",
    href: "/services/general-yard-care",
    image: "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=1200&q=85",
  },
];

export default function ServicesPage() {
  return (
    <>
      {/* Hero */}
      <section
        style={{
          position: "relative",
          paddingTop: 200,
          paddingBottom: 96,
          background: "linear-gradient(135deg, #050E1F 0%, #0B1F3A 100%)",
          color: "#F7F3EA",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: -200,
            right: -100,
            width: 500,
            height: 500,
            borderRadius: "50%",
            background: "radial-gradient(circle, rgba(199, 163, 82, 0.24) 0%, transparent 70%)",
            filter: "blur(80px)",
          }}
        />
        <div className="container" style={{ position: "relative" }}>
          <div className="eyebrow" style={{ color: "#E6C97C", marginBottom: 24 }}>
            Services
          </div>
          <h1
            style={{
              fontSize: "clamp(40px, 6.5vw, 84px)",
              fontWeight: 800,
              letterSpacing: "-0.035em",
              lineHeight: 1.05,
              color: "#F7F3EA",
              marginBottom: 24,
              maxWidth: 900,
            }}
          >
            One owner.
            <br />
            <span
              style={{
                background: "linear-gradient(135deg, #E6C97C 0%, #C7A352 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              Six services.
            </span>
            <br />
            Every season handled.
          </h1>
          <p style={{ fontSize: 18, color: "#A4ADBE", maxWidth: 620, lineHeight: 1.6 }}>
            From weekly mowing to snow removal, debris haul-outs to small tree work —
            Patriot Lawn Care covers what your Superior property actually needs.
          </p>
        </div>
      </section>

      {/* Service cards */}
      <section className="section" style={{ background: "#F7F3EA" }}>
        <div className="container">
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(2, 1fr)",
              gap: 24,
            }}
            className="services-page-grid"
          >
            {services.map((s, i) => {
              const Icon = s.icon;
              return (
                <ScrollReveal key={s.href} delay={i * 60}>
                  <Link
                    href={s.href}
                    className="service-page-card"
                    style={{
                      display: "block",
                      position: "relative",
                      borderRadius: 24,
                      overflow: "hidden",
                      border: "1.5px solid #D8CDB1",
                      transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
                      background: "#F7F3EA",
                    }}
                  >
                    <div
                      style={{
                        position: "relative",
                        height: 280,
                        overflow: "hidden",
                      }}
                    >
                      <img
                        src={s.image}
                        alt={s.title}
                        style={{
                          width: "100%",
                          height: "100%",
                          objectFit: "cover",
                          transition: "transform 0.6s cubic-bezier(0.4, 0, 0.2, 1)",
                        }}
                      />
                      <div
                        style={{
                          position: "absolute",
                          inset: 0,
                          background:
                            "linear-gradient(180deg, transparent 40%, rgba(11, 31, 58, 0.45) 100%)",
                        }}
                      />
                      <div
                        style={{
                          position: "absolute",
                          top: 20,
                          left: 20,
                          width: 52,
                          height: 52,
                          borderRadius: 14,
                          background: "#F7F3EA",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          color: "#0B1F3A",
                          boxShadow: "0 8px 24px rgba(0,0,0,0.15)",
                        }}
                      >
                        <Icon size={24} />
                      </div>
                    </div>
                    <div style={{ padding: 32 }}>
                      <h3
                        style={{
                          fontSize: 26,
                          fontWeight: 700,
                          letterSpacing: "-0.02em",
                          marginBottom: 12,
                        }}
                      >
                        {s.title}
                      </h3>
                      <p style={{ fontSize: 15, color: "#3A4658", lineHeight: 1.65, marginBottom: 20 }}>
                        {s.desc}
                      </p>
                      <span
                        style={{
                          display: "inline-flex",
                          alignItems: "center",
                          gap: 6,
                          fontSize: 14,
                          fontWeight: 700,
                          color: "#0B1F3A",
                        }}
                      >
                        Learn more <ArrowRight size={16} />
                      </span>
                    </div>
                  </Link>
                </ScrollReveal>
              );
            })}
          </div>
        </div>

        <style>{`
          .service-page-card:hover { border-color: #0B1F3A !important; transform: translateY(-4px) !important; box-shadow: 0 24px 48px rgba(11, 31, 58, 0.14) !important; }
          .service-page-card:hover img { transform: scale(1.05) !important; }
          @media (max-width: 800px) {
            .services-page-grid { grid-template-columns: 1fr !important; }
          }
        `}</style>
      </section>

      {/* CTA */}
      <section
        style={{
          background: "#EFE8D6",
          padding: "96px 0",
          textAlign: "center",
        }}
      >
        <div className="container">
          <ScrollReveal>
            <h2
              style={{
                fontSize: "clamp(32px, 4.5vw, 52px)",
                fontWeight: 800,
                letterSpacing: "-0.03em",
                lineHeight: 1.05,
                marginBottom: 20,
              }}
            >
              Not sure which fits?
            </h2>
            <p style={{ fontSize: 17, color: "#3A4658", maxWidth: 580, margin: "0 auto 32px" }}>
              Call James and describe it. He&apos;ll tell you exactly what your property needs — no upsell, no bundle pitch.
            </p>
            <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
              <Link href="/quote" className="btn btn-primary btn-lg">
                Get Free Quote <ArrowRight size={18} />
              </Link>
              <a href="tel:+17158176026" className="btn btn-outline-dark btn-lg">
                <Phone size={18} /> (715) 817-6026
              </a>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}

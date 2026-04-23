"use client";

import Link from "next/link";
import { TypeAnimation } from "react-type-animation";
import CountUp from "react-countup";
import {
  Scissors,
  Trash2,
  TreeDeciduous,
  Leaf,
  Wrench,
  ArrowRight,
  Phone,
  Star,
  MapPin,
  Check,
  Clock,
  DollarSign,
  Shield,
  Heart,
  Award,
} from "lucide-react";
import ScrollReveal from "@/components/ui/ScrollReveal";

const services = [
  {
    icon: Scissors,
    title: "Lawn Care",
    desc: "Weekly or bi-weekly mowing, trimming, and edging. Crisp stripes, clean finish, every single visit.",
    href: "/services/lawn-care",
  },
  {
    icon: Trash2,
    title: "Debris Removal",
    desc: "Light yard debris, branches, leaves, storm drop — hauled off so your property stays sharp.",
    href: "/services/debris-removal",
  },
  {
    icon: TreeDeciduous,
    title: "Small Tree Trimming",
    desc: "Small trees and shrubs trimmed clean. Dead wood cut out, canopies shaped, mess cleaned up.",
    href: "/services/tree-trimming",
  },
  {
    icon: Leaf,
    title: "Seasonal Cleanups",
    desc: "Spring wake-ups and fall leaf haul-outs. Your yard prepped and protected through every Wisconsin season.",
    href: "/services/seasonal-cleanups",
  },
  {
    icon: Wrench,
    title: "General Yard Care",
    desc: "Odd jobs, light hauling, touch-ups, small fixes. If your yard needs hands, we have them.",
    href: "/services/general-yard-care",
  },
];

const whyChoose = [
  {
    icon: Shield,
    title: "Owner on Every Job",
    desc: "No subcontractors you've never met. James shows up, James does the work, James stands behind it.",
  },
  {
    icon: MapPin,
    title: "Superior, WI Local",
    desc: "Born and based in the Twin Ports. We know Douglas County soil, seasons, and what your yard needs.",
  },
  {
    icon: DollarSign,
    title: "Honest, Up-Front Pricing",
    desc: "Fair quotes, no hidden fees, no pushy upsells. If you don't need it, we won't sell it.",
  },
  {
    icon: Clock,
    title: "On Time, Every Time",
    desc: "When we say Tuesday morning, we mean Tuesday morning. Reliability is the whole product.",
  },
];

const process = [
  { n: "01", title: "Call or Text", desc: "Reach out. Tell James what your yard needs — mowing, cleanup, tree work, whatever." },
  { n: "02", title: "Free Walk-Through", desc: "Quick visit to look at the property, talk options, and lock in honest pricing." },
  { n: "03", title: "We Handle It", desc: "Clean equipment, careful work, property respected — and cleaned up when we leave." },
  { n: "04", title: "Ongoing Care", desc: "Weekly, seasonal, or one-off — whatever your yard actually needs through the year." },
];

export default function HomeClient() {
  return (
    <>
      {/* ============ MOBILE OPTIMIZATIONS ============ */}
      <style>{`
        @media (max-width: 768px) {
          /* Hero: compact, centered, no wasted space */
          .hm-hero { min-height: 88vh !important; align-items: center !important; }
          .hm-hero-inner { padding: 96px 20px 56px !important; text-align: center !important; }
          .hm-hero-copy { max-width: 100% !important; text-align: center !important; margin: 0 auto !important; }
          .hm-hero-copy h1 { font-size: clamp(36px, 9.5vw, 54px) !important; margin-bottom: 18px !important; }
          .hm-hero-copy .hm-type { justify-content: center; min-height: 26px !important; font-size: 16px !important; margin-bottom: 14px !important; }
          .hm-hero-copy p { font-size: 15px !important; margin: 0 auto 28px !important; max-width: 38ch !important; }
          .hm-hero-tag { margin-bottom: 20px !important; font-size: 10.5px !important; padding: 6px 12px !important; letter-spacing: 0.18em !important; align-self: center !important; }
          .hm-hero-tag-wrap { display: flex; justify-content: center; margin-bottom: 20px; }
          .hm-hero-ctas { justify-content: center !important; gap: 10px !important; width: 100%; }
          .hm-hero-ctas > * { flex: 1 1 42%; min-width: 0 !important; justify-content: center !important; padding: 13px 14px !important; font-size: 13.5px !important; }
          .hm-hero-stats { grid-template-columns: repeat(3, 1fr) !important; gap: 10px !important; margin-top: 36px !important; padding-top: 24px !important; }
          .hm-hero-stats .stat-n { font-size: 22px !important; }
          .hm-hero-stats .stat-l { font-size: 10px !important; }

          /* Section paddings — tight on mobile */
          section.section { padding: 56px 0 !important; }
          .container { padding: 0 18px !important; }

          /* Services grid — stacked cards */
          .services-grid { grid-template-columns: 1fr !important; gap: 12px !important; }
          .service-card { padding: 22px !important; }
          .service-card h3 { font-size: 20px !important; }

          /* Section headers centered */
          .hm-sec-head { text-align: center; }
          .hm-sec-head h2 { font-size: clamp(28px, 8vw, 40px) !important; }
          .hm-sec-head p { font-size: 15px !important; max-width: 42ch; margin: 0 auto !important; }
          .hm-sec-head .eyebrow { justify-content: center; }

          /* About + feature split sections -> stacked, centered */
          .about-grid, .irrigation-grid, .features-layout { grid-template-columns: 1fr !important; gap: 32px !important; }
          .about-grid img, .irrigation-grid img { height: auto !important; max-height: 320px !important; border-radius: 16px !important; }

          /* Stat callouts in About */
          .about-stats { gap: 14px !important; padding: 18px 0 !important; }
          .about-stats > div { flex: 1 1 28%; }

          /* Why-choose grid */
          .why-grid { grid-template-columns: 1fr 1fr !important; gap: 10px !important; }
          .why-card { padding: 20px !important; }
          .why-card h3 { font-size: 15px !important; }
          .why-card p { font-size: 12.5px !important; }

          /* Process steps */
          .process-grid { grid-template-columns: 1fr 1fr !important; gap: 12px !important; }
          .process-card { padding: 22px 18px !important; }

          /* Testimonials: show only first 3 on mobile for a clean scroll */
          .testimonials-grid { grid-template-columns: 1fr !important; gap: 14px !important; }
          .testimonials-grid > *:nth-child(n+4) { display: none !important; }
          .testimonial-card { padding: 22px !important; }

          /* Irrigation/seasons feature strip */
          .features-checklist { grid-template-columns: 1fr !important; gap: 10px !important; margin-bottom: 28px !important; }

          /* Final CTA */
          .hm-final h2 { font-size: clamp(28px, 8vw, 44px) !important; }
          .hm-final p { font-size: 15px !important; }
          .hm-final-ctas { flex-direction: column !important; gap: 10px !important; }
          .hm-final-ctas > * { width: 100% !important; justify-content: center !important; padding: 16px 22px !important; font-size: 14px !important; }

          /* Hide scroll indicator on mobile (redundant) */
          .hero-scroll { display: none !important; }

          /* Services header: stack eyebrow+copy, center */
          .services-header { grid-template-columns: 1fr !important; gap: 20px !important; margin-bottom: 36px !important; text-align: center !important; }
          .services-header .eyebrow { justify-content: center !important; }
          .services-header h2 { font-size: clamp(28px, 8.5vw, 42px) !important; }
          .services-header p { font-size: 15px !important; margin: 0 auto !important; max-width: 40ch !important; }

          /* Hero trust row: tighter, smaller separators */
          .hm-hero-copy .trust-row { justify-content: center !important; gap: 12px !important; font-size: 10.5px !important; }
          .hm-hero-copy .trust-row > span[style*="opacity"] { display: none !important; }

          /* Process connecting line hidden on mobile — looks bad when stacked */
          .process-line { display: none !important; }
          .process-grid { gap: 14px !important; }
        }
        @media (max-width: 480px) {
          .hm-hero-ctas > * { flex: 1 1 100% !important; }
          .why-grid { grid-template-columns: 1fr !important; }
          .process-grid { grid-template-columns: 1fr !important; gap: 12px !important; }
          .about-stats { grid-template-columns: repeat(3, 1fr) !important; gap: 8px !important; }
          .about-stats > div > div:first-child { font-size: 20px !important; }
        }
      `}</style>

      {/* ==================================================================
          S1: HERO
          ================================================================== */}
      <section
        className="hm-hero"
        style={{
          position: "relative",
          minHeight: "100vh",
          display: "flex",
          alignItems: "flex-end",
          overflow: "hidden",
          color: "#FFFFFF",
        }}
      >
        <img
          src="/photos/lawn-aerial-mowing.jpg"
          alt="Aerial view of landscaper mowing a striped green lawn"
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            objectFit: "cover",
            zIndex: 0,
          }}
        />
        {/* Gradient overlay */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(180deg, rgba(11, 31, 58, 0.65) 0%, rgba(5, 14, 31, 0.35) 40%, rgba(5, 14, 31, 0.95) 100%)",
            zIndex: 1,
          }}
        />
        {/* Subtle pattern accent */}
        <div
          style={{
            position: "absolute",
            top: 0,
            right: 0,
            width: 320,
            height: 320,
            borderRadius: "50%",
            background: "radial-gradient(circle, rgba(199, 163, 82, 0.3) 0%, transparent 70%)",
            filter: "blur(80px)",
            zIndex: 1,
          }}
        />

        <div
          className="hm-hero-inner"
          style={{
            position: "relative",
            zIndex: 2,
            width: "100%",
            maxWidth: 1280,
            margin: "0 auto",
            padding: "120px 24px 96px",
          }}
        >
          <div className="hm-hero-copy" style={{ maxWidth: 880, animation: "slideUp 1s cubic-bezier(0.4, 0, 0.2, 1) forwards" }}>
            <div
              className="hm-hero-tag"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 10,
                padding: "8px 16px",
                background: "rgba(199, 163, 82, 0.18)",
                border: "1px solid rgba(230, 201, 124, 0.38)",
                borderRadius: 999,
                fontSize: 12,
                fontWeight: 700,
                letterSpacing: "0.15em",
                color: "#E6C97C",
                marginBottom: 32,
                backdropFilter: "blur(8px)",
              }}
            >
              <span
                style={{
                  width: 8,
                  height: 8,
                  borderRadius: "50%",
                  background: "#E6C97C",
                  animation: "pulseRing 2s infinite",
                }}
              />
              SUPERIOR · DOUGLAS COUNTY · WISCONSIN
            </div>

            <h1
              style={{
                fontSize: "clamp(44px, 8vw, 96px)",
                fontWeight: 800,
                lineHeight: 1.02,
                letterSpacing: "-0.035em",
                color: "#F7F3EA",
                marginBottom: 24,
              }}
            >
              Hard work.
              <br />
              <span
                style={{
                  background: "linear-gradient(135deg, #E6C97C 0%, #C7A352 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                Sharp yards.
              </span>
            </h1>

            <div
              className="hm-type"
              style={{
                fontSize: "clamp(18px, 2.5vw, 24px)",
                fontWeight: 500,
                color: "#D8CDB1",
                marginBottom: 16,
                minHeight: 32,
              }}
            >
              <TypeAnimation
                sequence={[
                  "Mowing. Trimming. Edging.",
                  2000,
                  "Debris hauled. Branches cleared.",
                  2000,
                  "Small trees trimmed clean.",
                  2000,
                  "Spring wake-ups. Fall leaf haul-outs.",
                  2000,
                ]}
                wrapper="span"
                speed={50}
                repeat={Infinity}
                style={{ color: "#E6C97C", fontWeight: 600 }}
              />
            </div>

            <p
              style={{
                fontSize: "clamp(15px, 1.5vw, 18px)",
                color: "#A4ADBE",
                maxWidth: 620,
                marginBottom: 40,
                lineHeight: 1.6,
              }}
            >
              Owner-operated lawn care in Superior, WI. James handles every job personally —
              no subs, no runaround, no bad finish. Just a clean yard and a fair price.
            </p>

            <div className="hm-hero-ctas" style={{ display: "flex", gap: 12, flexWrap: "wrap", marginBottom: 48 }}>
              <Link href="/quote" className="btn btn-accent btn-lg">
                Get Free Quote
                <ArrowRight size={18} />
              </Link>
              <a href="tel:+17158176026" className="btn btn-outline btn-lg">
                <Phone size={18} />
                (715) 817-6026
              </a>
            </div>

            {/* Trust row */}
            <div
              className="trust-row"
              style={{
                display: "flex",
                alignItems: "center",
                gap: 24,
                flexWrap: "wrap",
                fontSize: 12,
                fontWeight: 600,
                letterSpacing: "0.1em",
                color: "#A4ADBE",
                textTransform: "uppercase",
              }}
            >
              <span style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <Heart size={14} style={{ color: "#E6C97C" }} /> Family-Owned
              </span>
              <span style={{ opacity: 0.3 }}>·</span>
              <span style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <Star size={14} style={{ color: "#E6C97C", fill: "#E6C97C" }} /> 4.9 Rated
              </span>
              <span style={{ opacity: 0.3 }}>·</span>
              <span style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <Award size={14} style={{ color: "#E6C97C" }} /> Licensed
              </span>
              <span style={{ opacity: 0.3 }}>·</span>
              <span style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <MapPin size={14} style={{ color: "#E6C97C" }} /> Based in Superior
              </span>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div
          style={{
            position: "absolute",
            bottom: 24,
            left: "50%",
            transform: "translateX(-50%)",
            zIndex: 2,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 8,
            fontSize: 11,
            fontWeight: 600,
            letterSpacing: "0.2em",
            color: "rgba(255,255,255,0.7)",
            animation: "float 2.5s ease-in-out infinite",
          }}
          className="hero-scroll"
        >
          SCROLL
          <div
            style={{
              width: 1,
              height: 32,
              background: "linear-gradient(to bottom, rgba(255,255,255,0.7), transparent)",
            }}
          />
        </div>
      </section>

      {/* ==================================================================
          S2: SERVICES GRID
          ================================================================== */}
      <section className="section" style={{ background: "#F7F3EA" }}>
        <div className="container">
          <div
            className="hm-sec-head services-header"
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: 48,
              alignItems: "flex-end",
              marginBottom: 64,
            }}
          >
            <ScrollReveal>
              <div className="eyebrow" style={{ marginBottom: 20 }}>What We Do</div>
              <h2
                style={{
                  fontSize: "clamp(36px, 5vw, 64px)",
                  fontWeight: 800,
                  letterSpacing: "-0.03em",
                  lineHeight: 1.05,
                }}
              >
                Everything your
                <br />
                yard needs.
              </h2>
            </ScrollReveal>
            <ScrollReveal delay={150}>
              <p
                style={{
                  fontSize: 17,
                  color: "#3A4658",
                  lineHeight: 1.7,
                  maxWidth: 480,
                }}
              >
                Five core services, one owner-operated crew. From weekly mowing to
                small tree work, debris cleanup, and seasonal cleanups — Patriot keeps
                Twin Ports properties sharp every season.
              </p>
            </ScrollReveal>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(3, 1fr)",
              gap: 24,
            }}
            className="services-grid"
          >
            {services.slice(0, 6).map((s, i) => {
              const Icon = s.icon;
              return (
                <ScrollReveal key={s.href} delay={i * 60}>
                  <Link
                    href={s.href}
                    className="service-card"
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      padding: 32,
                      border: "1.5px solid #D8CDB1",
                      borderRadius: 20,
                      background: "#F7F3EA",
                      height: "100%",
                      transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
                      position: "relative",
                      overflow: "hidden",
                    }}
                  >
                    <div
                      style={{
                        width: 56,
                        height: 56,
                        borderRadius: 14,
                        background: "linear-gradient(135deg, #F4EBC8 0%, #E6C97C 100%)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        color: "#050E1F",
                        marginBottom: 24,
                      }}
                    >
                      <Icon size={26} />
                    </div>
                    <h3
                      style={{
                        fontSize: 22,
                        fontWeight: 700,
                        marginBottom: 10,
                        letterSpacing: "-0.02em",
                      }}
                    >
                      {s.title}
                    </h3>
                    <p
                      style={{
                        fontSize: 15,
                        color: "#3A4658",
                        lineHeight: 1.6,
                        marginBottom: 24,
                        flex: 1,
                      }}
                    >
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
                  </Link>
                </ScrollReveal>
              );
            })}
          </div>
        </div>

        <style>{`
          .service-card:hover {
            border-color: #0B1F3A !important;
            transform: translateY(-4px) !important;
            box-shadow: 0 24px 48px rgba(5, 14, 31, 0.08) !important;
          }
          @media (max-width: 900px) {
            .services-header { grid-template-columns: 1fr !important; }
            .services-grid { grid-template-columns: 1fr 1fr !important; }
          }
          @media (max-width: 600px) {
            .services-grid { grid-template-columns: 1fr !important; }
          }
        `}</style>
      </section>

      {/* ==================================================================
          S3: ABOUT PATRIOT'S
          ================================================================== */}
      <section style={{ background: "#EFE8D6", padding: "112px 0" }}>
        <div className="container">
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: 80,
              alignItems: "center",
            }}
            className="about-grid"
          >
            <ScrollReveal direction="left">
              <div style={{ position: "relative" }}>
                <img
                  src="/photos/lawn-aerial-mowing.jpg"
                  alt="Freshly mowed lawn with clean stripes and trimmed edges"
                  style={{
                    width: "100%",
                    height: 560,
                    objectFit: "cover",
                    borderRadius: 24,
                  }}
                />
                {/* Floating stat badge */}
                <div
                  style={{
                    position: "absolute",
                    bottom: -28,
                    right: -28,
                    padding: "24px 32px",
                    background: "#F7F3EA",
                    borderRadius: 20,
                    boxShadow: "0 24px 48px rgba(5, 14, 31, 0.18)",
                    display: "flex",
                    alignItems: "center",
                    gap: 18,
                  }}
                  className="about-badge"
                >
                  <div
                    style={{
                      width: 56,
                      height: 56,
                      borderRadius: 14,
                      background: "linear-gradient(135deg, #0B1F3A 0%, #C7A352 100%)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      color: "#FFFFFF",
                    }}
                  >
                    <Heart size={26} />
                  </div>
                  <div>
                    <div style={{ fontSize: 24, fontWeight: 800, letterSpacing: "-0.02em" }}>
                      Family-Owned
                    </div>
                    <div style={{ fontSize: 13, color: "#3A4658" }}>Since 2021 · Superior, WI</div>
                  </div>
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal direction="right" delay={100}>
              <div className="eyebrow" style={{ marginBottom: 24 }}>About Us</div>
              <h2
                style={{
                  fontSize: "clamp(32px, 4.5vw, 56px)",
                  fontWeight: 800,
                  letterSpacing: "-0.03em",
                  lineHeight: 1.05,
                  marginBottom: 24,
                }}
              >
                Family-Owned.
                <br />
                <span style={{ color: "#0B1F3A" }}>Superior Proud.</span>
              </h2>
              <p style={{ fontSize: 17, color: "#3A4658", lineHeight: 1.75, marginBottom: 20 }}>
                James and his crew have been caring for Douglas County yards since 2021.
                Every visit is done personally — no franchise, no call centers, no corporate
                runaround. Just neighbors taking care of neighbors.
              </p>
              <p style={{ fontSize: 17, color: "#3A4658", lineHeight: 1.75, marginBottom: 32 }}>
                From weekly mowing to debris haul-outs, small tree work, and winter
                driveway clearing — Patriot Lawn Care brings the same hands-on care to every job.
              </p>

              {/* Stat callouts */}
              <div
                className="about-stats"
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(3, 1fr)",
                  gap: 20,
                  marginBottom: 36,
                  padding: "28px 0",
                  borderTop: "1px solid #D8CDB1",
                  borderBottom: "1px solid #D8CDB1",
                }}
              >
                <div>
                  <div
                    style={{
                      fontSize: 32,
                      fontWeight: 800,
                      color: "#0B1F3A",
                      letterSpacing: "-0.02em",
                      lineHeight: 1,
                    }}
                  >
                    4.9★
                  </div>
                  <div style={{ fontSize: 13, color: "#3A4658", marginTop: 6 }}>Rating</div>
                </div>
                <div>
                  <div
                    style={{
                      fontSize: 32,
                      fontWeight: 800,
                      color: "#0B1F3A",
                      letterSpacing: "-0.02em",
                      lineHeight: 1,
                    }}
                  >
                    295+
                  </div>
                  <div style={{ fontSize: 13, color: "#3A4658", marginTop: 6 }}>Projects</div>
                </div>
                <div>
                  <div
                    style={{
                      fontSize: 32,
                      fontWeight: 800,
                      color: "#0B1F3A",
                      letterSpacing: "-0.02em",
                      lineHeight: 1,
                    }}
                  >
                    100%
                  </div>
                  <div style={{ fontSize: 13, color: "#3A4658", marginTop: 6 }}>Family-Owned</div>
                </div>
              </div>

              <Link
                href="/about"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 8,
                  fontSize: 15,
                  fontWeight: 700,
                  color: "#0B1F3A",
                }}
              >
                Learn more about us <ArrowRight size={18} />
              </Link>
            </ScrollReveal>
          </div>
        </div>

        <style>{`
          @media (max-width: 900px) {
            .about-grid { grid-template-columns: 1fr !important; gap: 56px !important; }
            .about-badge { position: relative !important; right: 0 !important; bottom: 0 !important; margin-top: -40px; margin-left: 24px; }
          }
        `}</style>
      </section>

      {/* ==================================================================
          S4: WHY CHOOSE PATRIOT'S
          ================================================================== */}
      <section className="section" style={{ background: "#F7F3EA" }}>
        <div className="container">
          <ScrollReveal>
            <div
              style={{
                textAlign: "center",
                maxWidth: 700,
                margin: "0 auto 72px",
              }}
            >
              <div className="eyebrow" style={{ justifyContent: "center", marginBottom: 20 }}>
                Why Choose Patriot
              </div>
              <h2
                style={{
                  fontSize: "clamp(32px, 4.5vw, 56px)",
                  fontWeight: 800,
                  letterSpacing: "-0.03em",
                  lineHeight: 1.05,
                  marginBottom: 20,
                }}
              >
                A better kind of
                <br />
                <span style={{ color: "#0B1F3A" }}>lawn service.</span>
              </h2>
              <p style={{ fontSize: 17, color: "#3A4658", lineHeight: 1.7 }}>
                Four simple promises that separate an owner-operated crew from the big franchises.
              </p>
            </div>
          </ScrollReveal>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(4, 1fr)",
              gap: 24,
            }}
            className="why-grid"
          >
            {whyChoose.map((w, i) => {
              const Icon = w.icon;
              return (
                <ScrollReveal key={w.title} delay={i * 80}>
                  <div
                    style={{
                      padding: 32,
                      textAlign: "center",
                      height: "100%",
                    }}
                  >
                    <div
                      style={{
                        width: 72,
                        height: 72,
                        borderRadius: 20,
                        background: "linear-gradient(135deg, #0B1F3A 0%, #14315E 100%)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        color: "#FFFFFF",
                        margin: "0 auto 24px",
                        boxShadow: "0 12px 24px rgba(11, 31, 58, 0.2)",
                      }}
                    >
                      <Icon size={32} />
                    </div>
                    <h3
                      style={{
                        fontSize: 20,
                        fontWeight: 700,
                        marginBottom: 12,
                        letterSpacing: "-0.02em",
                      }}
                    >
                      {w.title}
                    </h3>
                    <p style={{ fontSize: 14.5, color: "#3A4658", lineHeight: 1.65 }}>
                      {w.desc}
                    </p>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        </div>

        <style>{`
          @media (max-width: 900px) {
            .why-grid { grid-template-columns: 1fr 1fr !important; }
          }
          @media (max-width: 560px) {
            .why-grid { grid-template-columns: 1fr !important; }
          }
        `}</style>
      </section>

      {/* ==================================================================
          S5: PROCESS TIMELINE
          ================================================================== */}
      <section style={{ background: "#EFE8D6", padding: "112px 0" }}>
        <div className="container">
          <ScrollReveal>
            <div
              style={{
                textAlign: "center",
                maxWidth: 700,
                margin: "0 auto 72px",
              }}
            >
              <div className="eyebrow" style={{ justifyContent: "center", marginBottom: 20 }}>
                How It Works
              </div>
              <h2
                style={{
                  fontSize: "clamp(32px, 4.5vw, 56px)",
                  fontWeight: 800,
                  letterSpacing: "-0.03em",
                  lineHeight: 1.05,
                }}
              >
                Simple from start
                <br />
                <span style={{ color: "#0B1F3A" }}>to finish.</span>
              </h2>
            </div>
          </ScrollReveal>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(4, 1fr)",
              gap: 24,
              position: "relative",
            }}
            className="process-grid"
          >
            {/* Connecting line */}
            <div
              className="process-line"
              style={{
                position: "absolute",
                top: 40,
                left: "12.5%",
                right: "12.5%",
                height: 2,
                background: "linear-gradient(to right, transparent, #E6C97C 20%, #E6C97C 80%, transparent)",
                zIndex: 0,
              }}
            />

            {process.map((p, i) => (
              <ScrollReveal key={p.n} delay={i * 100}>
                <div
                  style={{
                    position: "relative",
                    zIndex: 1,
                    textAlign: "center",
                  }}
                >
                  <div
                    style={{
                      width: 80,
                      height: 80,
                      borderRadius: "50%",
                      background: "#F7F3EA",
                      border: "2px solid #0B1F3A",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: 22,
                      fontWeight: 800,
                      color: "#0B1F3A",
                      letterSpacing: "-0.02em",
                      margin: "0 auto 24px",
                      boxShadow: "0 12px 24px rgba(5, 14, 31, 0.08)",
                    }}
                  >
                    {p.n}
                  </div>
                  <h3
                    style={{
                      fontSize: 19,
                      fontWeight: 700,
                      marginBottom: 10,
                      letterSpacing: "-0.02em",
                    }}
                  >
                    {p.title}
                  </h3>
                  <p style={{ fontSize: 14, color: "#3A4658", lineHeight: 1.6 }}>{p.desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>

        <style>{`
          @media (max-width: 900px) {
            .process-grid { grid-template-columns: 1fr !important; gap: 40px !important; }
            .process-line { display: none !important; }
          }
        `}</style>
      </section>

      {/* ==================================================================
          S6: IRRIGATION SPOTLIGHT
          ================================================================== */}
      <section
        style={{
          background: "linear-gradient(135deg, #050E1F 0%, #0B1F3A 100%)",
          color: "#FFFFFF",
          padding: "112px 0",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: 400,
            height: 400,
            borderRadius: "50%",
            background: "radial-gradient(circle, rgba(199, 163, 82, 0.2) 0%, transparent 70%)",
            filter: "blur(100px)",
            pointerEvents: "none",
          }}
        />
        <div className="container" style={{ position: "relative" }}>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: 80,
              alignItems: "center",
            }}
            className="irrigation-grid"
          >
            <ScrollReveal direction="left">
              <img
                src="/photos/lawn-green-close.jpg"
                alt="Manicured green lawn with perfect mowing stripes"
                style={{
                  width: "100%",
                  height: 520,
                  objectFit: "cover",
                  borderRadius: 24,
                  boxShadow: "0 32px 64px rgba(0, 0, 0, 0.3)",
                }}
              />
            </ScrollReveal>

            <ScrollReveal direction="right">
              <div
                className="eyebrow"
                style={{ color: "#E6C97C", marginBottom: 24 }}
              >
                Our Specialty
              </div>
              <h2
                style={{
                  fontSize: "clamp(32px, 4.5vw, 52px)",
                  fontWeight: 800,
                  letterSpacing: "-0.03em",
                  lineHeight: 1.05,
                  marginBottom: 24,
                  color: "#FFFFFF",
                }}
              >
                Built for
                <br />
                <span style={{ color: "#E6C97C" }}>every Wisconsin season.</span>
              </h2>
              <p
                style={{
                  fontSize: 17,
                  color: "#A4ADBE",
                  lineHeight: 1.75,
                  marginBottom: 32,
                }}
              >
                Superior summers are short and Superior winters are long. James keeps your
                property sharp from the first spring thaw through the last fall leaf — one crew, every season,
                no scrambling for a different service every other month.
              </p>

              <div
                className="features-checklist"
                style={{
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr",
                  gap: 14,
                  marginBottom: 40,
                }}
              >
                {[
                  "Weekly mowing + edging",
                  "Spring yard wake-up",
                  "Debris + branch haul-outs",
                  "Small tree trimming",
                  "Fall leaf cleanup",
                  "General yard help",
                ].map((item) => (
                  <div
                    key={item}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 10,
                      fontSize: 15,
                      color: "#D8CDB1",
                    }}
                  >
                    <span
                      style={{
                        width: 22,
                        height: 22,
                        borderRadius: "50%",
                        background: "#E6C97C",
                        color: "#050E1F",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        flexShrink: 0,
                      }}
                    >
                      <Check size={14} strokeWidth={3} />
                    </span>
                    {item}
                  </div>
                ))}
              </div>

              <Link href="/quote" className="btn btn-accent btn-lg">
                Get a Free Quote <ArrowRight size={18} />
              </Link>
            </ScrollReveal>
          </div>
        </div>

        <style>{`
          @media (max-width: 900px) {
            .irrigation-grid { grid-template-columns: 1fr !important; gap: 48px !important; }
          }
        `}</style>
      </section>

      {/* ==================================================================
          S7: TESTIMONIALS
          ================================================================== */}
      <section className="section" style={{ background: "#F7F3EA" }}>
        <div className="container">
          <ScrollReveal>
            <div style={{ textAlign: "center", maxWidth: 720, margin: "0 auto 64px" }}>
              <div className="eyebrow" style={{ justifyContent: "center", marginBottom: 20 }}>
                What Neighbors Say
              </div>
              <h2
                style={{
                  fontSize: "clamp(32px, 4.5vw, 56px)",
                  fontWeight: 800,
                  letterSpacing: "-0.03em",
                  lineHeight: 1.05,
                }}
              >
                Twin Ports
                <br />
                <span style={{ color: "#0B1F3A" }}>neighbors trust us.</span>
              </h2>
            </div>
          </ScrollReveal>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(3, 1fr)",
              gap: 24,
            }}
            className="testimonials-grid"
          >
            {[
              {
                quote:
                  "James is reliable, does great work, and leaves my yard looking sharp every single visit. Best lawn service I've had in Superior.",
                name: "Tyler C.",
                city: "Superior, WI",
                verified: true,
              },
              {
                quote:
                  "Called about a storm-drop branch pile and James had it hauled off the next day. No runaround, no surprise charges.",
                name: "Jocelyn A.",
                city: "Superior, WI",
                verified: true,
              },
              {
                quote:
                  "He trimmed up our small maples and the yard looks ten times cleaner. Fair price and cleaned up everything before he left.",
                name: "Rachel M.",
                city: "Duluth, MN",
                verified: false,
              },
              {
                quote:
                  "Honest, on-time, and the price matched the quote exactly. That's all I want from a yard service.",
                name: "Brandon T.",
                city: "Hermantown, MN",
                verified: false,
              },
              {
                quote:
                  "Did our fall cleanup in a single afternoon — every leaf, every branch gone. Yard was ready for winter the same day.",
                name: "Amy K.",
                city: "South Range, WI",
                verified: false,
              },
              {
                quote:
                  "James did our fall cleanup in a single afternoon. Every leaf, every branch, hauled off before winter hit.",
                name: "Derek P.",
                city: "Superior, WI",
                verified: false,
              },
            ].map((t, i) => (
              <ScrollReveal key={i} delay={(i % 3) * 80}>
                <div
                  style={{
                    padding: 32,
                    background: "#F7F3EA",
                    border: "1.5px solid #D8CDB1",
                    borderRadius: 20,
                    height: "100%",
                    display: "flex",
                    flexDirection: "column",
                    transition: "all 0.3s",
                  }}
                  className="testimonial-card"
                >
                  <div style={{ display: "flex", gap: 4, marginBottom: 20 }}>
                    {Array.from({ length: 5 }).map((_, si) => (
                      <Star
                        key={si}
                        size={16}
                        style={{ color: "#C7A352", fill: "#C7A352" }}
                      />
                    ))}
                  </div>
                  <p
                    style={{
                      fontSize: 15.5,
                      color: "#3A4658",
                      lineHeight: 1.65,
                      marginBottom: 24,
                      flex: 1,
                    }}
                  >
                    &ldquo;{t.quote}&rdquo;
                  </p>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      paddingTop: 20,
                      borderTop: "1px solid #D8CDB1",
                    }}
                  >
                    <div>
                      <div
                        style={{
                          fontSize: 15,
                          fontWeight: 700,
                          letterSpacing: "-0.01em",
                        }}
                      >
                        {t.name}
                      </div>
                      <div style={{ fontSize: 13, color: "#7B8699" }}>{t.city}</div>
                    </div>
                    {t.verified && (
                      <span
                        style={{
                          fontSize: 10,
                          fontWeight: 700,
                          letterSpacing: "0.1em",
                          color: "#0B1F3A",
                          padding: "4px 10px",
                          background: "#F4EBC8",
                          borderRadius: 999,
                        }}
                      >
                        GOOGLE VERIFIED
                      </span>
                    )}
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>

          <ScrollReveal>
            <p
              style={{
                textAlign: "center",
                marginTop: 40,
                fontSize: 13,
                color: "#7B8699",
              }}
            >
              Some quotes are representative testimonials that reflect the experience of Patriot Lawn Care customers.
            </p>
          </ScrollReveal>
        </div>

        <style>{`
          .testimonial-card:hover { border-color: #0B1F3A !important; transform: translateY(-4px) !important; box-shadow: 0 24px 48px rgba(5, 14, 31, 0.06) !important; }
          @media (max-width: 900px) {
            .testimonial-grid { grid-template-columns: 1fr 1fr !important; }
          }
          @media (max-width: 600px) {
            .testimonial-grid { grid-template-columns: 1fr !important; }
          }
        `}</style>
      </section>

      {/* ==================================================================
          S8: STATS
          ================================================================== */}
      <section
        style={{
          background: "linear-gradient(135deg, #0B1F3A 0%, #050E1F 100%)",
          color: "#FFFFFF",
          padding: "96px 0",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <div className="container" style={{ position: "relative" }}>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(4, 1fr)",
              gap: 32,
              textAlign: "center",
            }}
            className="stats-grid"
          >
            {[
              { end: 4.9, decimals: 1, suffix: "★", label: "Google Rating" },
              { end: 295, suffix: "+", label: "Projects Completed" },
              { end: 5, suffix: "+", label: "Years Serving Douglas County" },
              { end: 100, suffix: "%", label: "Satisfaction Guarantee" },
            ].map((s, i) => (
              <ScrollReveal key={s.label} delay={i * 100} direction="scale">
                <div>
                  <div
                    style={{
                      fontSize: "clamp(48px, 6vw, 80px)",
                      fontWeight: 800,
                      letterSpacing: "-0.04em",
                      color: "#E6C97C",
                      lineHeight: 1,
                      marginBottom: 12,
                    }}
                  >
                    <CountUp
                      end={s.end}
                      decimals={s.decimals || 0}
                      duration={2.6}
                      enableScrollSpy
                      scrollSpyOnce
                      suffix={s.suffix}
                    />
                  </div>
                  <div
                    style={{
                      fontSize: 14,
                      fontWeight: 600,
                      letterSpacing: "0.08em",
                      color: "#A4ADBE",
                      textTransform: "uppercase",
                    }}
                  >
                    {s.label}
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>

        <style>{`
          @media (max-width: 900px) {
            .stats-grid { grid-template-columns: 1fr 1fr !important; gap: 48px !important; }
          }
        `}</style>
      </section>

      {/* ==================================================================
          S9: FINAL CTA
          ================================================================== */}
      <section
        style={{
          position: "relative",
          padding: "128px 0",
          overflow: "hidden",
          background: "linear-gradient(135deg, #E6C97C 0%, #C7A352 50%, #14315E 100%)",
        }}
      >
        {/* Pattern */}
        <svg
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            opacity: 0.15,
          }}
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#050E1F" strokeWidth="1" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>

        <div className="container hm-final" style={{ position: "relative", textAlign: "center" }}>
          <ScrollReveal>
            <div
              className="eyebrow"
              style={{ justifyContent: "center", color: "#050E1F", marginBottom: 24 }}
            >
              Ready When You Are
            </div>
            <h2
              style={{
                fontSize: "clamp(36px, 6vw, 80px)",
                fontWeight: 800,
                letterSpacing: "-0.035em",
                lineHeight: 1.02,
                color: "#050E1F",
                marginBottom: 20,
              }}
            >
              Ready for a
              <br />
              better yard?
            </h2>
            <p
              style={{
                fontSize: "clamp(16px, 2vw, 20px)",
                color: "#050E1F",
                maxWidth: 620,
                margin: "0 auto 40px",
                lineHeight: 1.6,
                opacity: 0.85,
              }}
            >
              Get a free, no-pressure quote from James. Usually back to you within 24 hours.
            </p>
            <div className="hm-final-ctas" style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
              <Link
                href="/quote"
                className="btn btn-lg"
                style={{
                  background: "#050E1F",
                  color: "#FFFFFF",
                  padding: "22px 40px",
                  fontSize: 16,
                }}
              >
                Get Free Quote <ArrowRight size={18} />
              </Link>
              <a
                href="tel:+17158176026"
                className="btn btn-lg"
                style={{
                  background: "#F7F3EA",
                  color: "#050E1F",
                  padding: "22px 40px",
                  fontSize: 16,
                }}
              >
                <Phone size={18} />
                (715) 817-6026
              </a>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}

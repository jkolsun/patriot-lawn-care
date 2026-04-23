import type { Metadata } from "next";
import Link from "next/link";
import {
  Heart,
  Award,
  Users,
  Leaf,
  ArrowRight,
  Phone,
  Sparkles,
  MapPin,
  CheckCircle2,
  Calendar,
} from "lucide-react";
import ScrollReveal from "@/components/ui/ScrollReveal";

export const metadata: Metadata = {
  title: "About Patriot Lawn Care — Family-Owned in Superior, WI",
  description:
    "Meet James and the Patriot Lawn Care crew. A family-owned landscaping company serving Superior and the Twin Ports since 2021 with honest work and personal service.",
};

const values = [
  {
    icon: Heart,
    title: "Personal Service",
    desc: "Every job is done personally — no call centers, no franchise handoffs. You talk to the people doing the work.",
  },
  {
    icon: Sparkles,
    title: "Quality First",
    desc: "We don't cut corners. The details that other companies skip are where we start.",
  },
  {
    icon: Users,
    title: "Community-Rooted",
    desc: "We live where we work. Your yard is one of our neighbors, and that matters.",
  },
  {
    icon: Award,
    title: "Honest Pricing",
    desc: "Transparent quotes, no upsells, no surprises. What we say is what you pay.",
  },
];

const timeline = [
  {
    year: "2021",
    title: "Patriot Lawn Care Founded",
    desc: "James launched Patriot Lawn Care in Superior with a simple promise: do good work for good people.",
  },
  {
    year: "2022",
    title: "Growing Roots",
    desc: "First full season of weekly lawn maintenance across Superior and South Range, with word spreading fast.",
  },
  {
    year: "2023",
    title: "Expanded Services",
    desc: "Added debris removal and small tree trimming to meet demand from Superior homeowners.",
  },
  {
    year: "2024",
    title: "Full-Service Team",
    desc: "Expanded to cover every Wisconsin season — added seasonal cleanups and snow removal.",
  },
  {
    year: "2025",
    title: "Serving All Douglas County",
    desc: "Trusted by homes and businesses across Superior, Duluth, and Douglas County.",
  },
];

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section
        style={{
          position: "relative",
          paddingTop: 200,
          paddingBottom: 120,
          overflow: "hidden",
          color: "#FFFFFF",
        }}
      >
        <img
          src="https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?w=1920&q=80"
          alt="Garden path lined with rose bushes and hedges"
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            objectFit: "cover",
            zIndex: 0,
          }}
        />
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(180deg, rgba(11, 31, 58, 0.8) 0%, rgba(5, 14, 31, 0.75) 100%)",
            zIndex: 1,
          }}
        />

        <div className="container" style={{ position: "relative", zIndex: 2 }}>
          <div style={{ maxWidth: 860 }}>
            <div
              className="eyebrow"
              style={{
                color: "#E6C97C",
                marginBottom: 24,
              }}
            >
              About Patriot Lawn Care
            </div>
            <h1
              style={{
                fontSize: "clamp(40px, 6.5vw, 84px)",
                fontWeight: 800,
                lineHeight: 1.05,
                letterSpacing: "-0.035em",
                color: "#FFFFFF",
                marginBottom: 24,
              }}
            >
              A family, a<br />
              <span
                style={{
                  background: "linear-gradient(135deg, #E6C97C 0%, #C7A352 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                community, a yard
              </span>
              <br />
              at a time.
            </h1>
            <p
              style={{
                fontSize: "clamp(16px, 1.8vw, 20px)",
                color: "#D8CDB1",
                maxWidth: 640,
                lineHeight: 1.65,
              }}
            >
              Patriot Lawn Care is the family-owned landscaping company Douglas County
              homeowners have been looking for. No franchise fees. No corporate runaround.
              Just James and his crew, caring for yards the way they&apos;d want their own cared for.
            </p>
          </div>
        </div>
      </section>

      {/* James's Story */}
      <section className="section" style={{ background: "#F7F3EA" }}>
        <div className="container">
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: 80,
              alignItems: "center",
            }}
            className="story-grid"
          >
            <ScrollReveal direction="left">
              <img
                src="https://images.unsplash.com/photo-1592596293506-62dbe13be8fb?w=1600&q=85"
                alt="Freshly cut lawn with clean stripes — Patriot Lawn Care work"
                style={{
                  width: "100%",
                  height: 600,
                  objectFit: "cover",
                  borderRadius: 24,
                }}
              />
            </ScrollReveal>

            <ScrollReveal direction="right">
              <div className="eyebrow" style={{ marginBottom: 24 }}>James&apos;s Story</div>
              <h2
                style={{
                  fontSize: "clamp(32px, 4.5vw, 56px)",
                  fontWeight: 800,
                  letterSpacing: "-0.03em",
                  lineHeight: 1.05,
                  marginBottom: 24,
                }}
              >
                Started with a
                <br />
                <span style={{ color: "#0B1F3A" }}>single mower.</span>
              </h2>
              <p style={{ fontSize: 17, color: "#3A4658", lineHeight: 1.8, marginBottom: 18 }}>
                James founded Patriot Lawn Care in 2021 with a pickup truck,
                a trusty mower, and a belief that Douglas County deserved better lawn care
                than the big corporate franchises were offering.
              </p>
              <p style={{ fontSize: 17, color: "#3A4658", lineHeight: 1.8, marginBottom: 18 }}>
                A few years later, the team has grown — and so has the service menu. But
                the commitment hasn&apos;t changed: every visit is personal, every job
                matters, and every customer is a neighbor.
              </p>
              <p style={{ fontSize: 17, color: "#3A4658", lineHeight: 1.8, marginBottom: 32 }}>
                From weekly mowing to debris haul-outs, small tree trimming to winter snow
                removal, Patriot is the one-call yard partner keeping Superior properties
                sharp through every season.
              </p>

              <div
                style={{
                  display: "flex",
                  gap: 24,
                  flexWrap: "wrap",
                  padding: "24px 0",
                  borderTop: "1px solid #D8CDB1",
                  borderBottom: "1px solid #D8CDB1",
                }}
              >
                <div>
                  <div style={{ fontSize: 28, fontWeight: 800, color: "#0B1F3A", letterSpacing: "-0.02em" }}>
                    5+
                  </div>
                  <div style={{ fontSize: 13, color: "#3A4658" }}>Years in business</div>
                </div>
                <div>
                  <div style={{ fontSize: 28, fontWeight: 800, color: "#0B1F3A", letterSpacing: "-0.02em" }}>
                    13
                  </div>
                  <div style={{ fontSize: 13, color: "#3A4658" }}>Cities served</div>
                </div>
                <div>
                  <div style={{ fontSize: 28, fontWeight: 800, color: "#0B1F3A", letterSpacing: "-0.02em" }}>
                    295+
                  </div>
                  <div style={{ fontSize: 13, color: "#3A4658" }}>Projects completed</div>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>

        <style>{`
          @media (max-width: 900px) {
            .story-grid { grid-template-columns: 1fr !important; gap: 56px !important; }
          }
        `}</style>
      </section>

      {/* Values */}
      <section style={{ background: "#EFE8D6", padding: "112px 0" }}>
        <div className="container">
          <ScrollReveal>
            <div style={{ textAlign: "center", maxWidth: 700, margin: "0 auto 72px" }}>
              <div className="eyebrow" style={{ justifyContent: "center", marginBottom: 20 }}>
                Our Values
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
                What we stand for.
              </h2>
              <p style={{ fontSize: 17, color: "#3A4658", lineHeight: 1.7 }}>
                The principles that shape every visit, every job, every relationship.
              </p>
            </div>
          </ScrollReveal>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(2, 1fr)",
              gap: 24,
            }}
            className="values-grid"
          >
            {values.map((v, i) => {
              const Icon = v.icon;
              return (
                <ScrollReveal key={v.title} delay={i * 80}>
                  <div
                    style={{
                      padding: 40,
                      background: "#F7F3EA",
                      borderRadius: 20,
                      border: "1.5px solid #D8CDB1",
                      display: "flex",
                      gap: 24,
                      height: "100%",
                    }}
                  >
                    <div
                      style={{
                        width: 64,
                        height: 64,
                        borderRadius: 16,
                        background: "linear-gradient(135deg, #0B1F3A 0%, #C7A352 100%)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        color: "#FFFFFF",
                        flexShrink: 0,
                      }}
                    >
                      <Icon size={28} />
                    </div>
                    <div>
                      <h3
                        style={{
                          fontSize: 22,
                          fontWeight: 700,
                          marginBottom: 10,
                          letterSpacing: "-0.02em",
                        }}
                      >
                        {v.title}
                      </h3>
                      <p style={{ fontSize: 15, color: "#3A4658", lineHeight: 1.65 }}>{v.desc}</p>
                    </div>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        </div>

        <style>{`
          @media (max-width: 700px) {
            .values-grid { grid-template-columns: 1fr !important; }
          }
        `}</style>
      </section>

      {/* Timeline */}
      <section className="section" style={{ background: "#F7F3EA" }}>
        <div className="container">
          <ScrollReveal>
            <div style={{ textAlign: "center", maxWidth: 700, margin: "0 auto 72px" }}>
              <div className="eyebrow" style={{ justifyContent: "center", marginBottom: 20 }}>
                Our Journey
              </div>
              <h2
                style={{
                  fontSize: "clamp(32px, 4.5vw, 56px)",
                  fontWeight: 800,
                  letterSpacing: "-0.03em",
                  lineHeight: 1.05,
                }}
              >
                How we grew.
              </h2>
            </div>
          </ScrollReveal>

          <div style={{ maxWidth: 860, margin: "0 auto", position: "relative" }}>
            {/* Vertical line */}
            <div
              style={{
                position: "absolute",
                left: 40,
                top: 0,
                bottom: 0,
                width: 2,
                background: "linear-gradient(to bottom, #E6C97C, #0B1F3A)",
              }}
              className="timeline-line"
            />

            {timeline.map((t, i) => (
              <ScrollReveal key={t.year} delay={i * 80}>
                <div
                  style={{
                    position: "relative",
                    paddingLeft: 96,
                    paddingBottom: i === timeline.length - 1 ? 0 : 40,
                  }}
                  className="timeline-item"
                >
                  <div
                    style={{
                      position: "absolute",
                      left: 22,
                      top: 0,
                      width: 38,
                      height: 38,
                      borderRadius: "50%",
                      background: "#F7F3EA",
                      border: "3px solid #0B1F3A",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      color: "#0B1F3A",
                    }}
                    className="timeline-dot"
                  >
                    <Calendar size={16} />
                  </div>
                  <div
                    style={{
                      fontSize: 14,
                      fontWeight: 800,
                      color: "#C7A352",
                      letterSpacing: "0.15em",
                      marginBottom: 4,
                    }}
                  >
                    {t.year}
                  </div>
                  <h3
                    style={{
                      fontSize: 22,
                      fontWeight: 700,
                      letterSpacing: "-0.02em",
                      marginBottom: 8,
                    }}
                  >
                    {t.title}
                  </h3>
                  <p style={{ fontSize: 16, color: "#3A4658", lineHeight: 1.65 }}>{t.desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section
        style={{
          background: "linear-gradient(135deg, #0B1F3A 0%, #050E1F 100%)",
          padding: "96px 0",
          color: "#FFFFFF",
          textAlign: "center",
        }}
      >
        <div className="container">
          <ScrollReveal>
            <h2
              style={{
                fontSize: "clamp(32px, 4.5vw, 56px)",
                fontWeight: 800,
                letterSpacing: "-0.03em",
                lineHeight: 1.05,
                marginBottom: 20,
                color: "#FFFFFF",
              }}
            >
              Let&apos;s get started.
            </h2>
            <p
              style={{
                fontSize: 18,
                color: "#A4ADBE",
                maxWidth: 600,
                margin: "0 auto 36px",
              }}
            >
              Free quote, honest pricing, zero pressure. Reach out today.
            </p>
            <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
              <Link href="/quote" className="btn btn-accent btn-lg">
                Get Free Quote <ArrowRight size={18} />
              </Link>
              <a href="tel:+17158176026" className="btn btn-outline btn-lg">
                <Phone size={18} /> (715) 817-6026
              </a>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}

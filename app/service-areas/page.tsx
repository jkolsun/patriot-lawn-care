import type { Metadata } from "next";
import Link from "next/link";
import { MapPin, ArrowRight, Phone, CheckCircle2 } from "lucide-react";
import ScrollReveal from "@/components/ui/ScrollReveal";

export const metadata: Metadata = {
  title: "Service Areas — Patriot Lawn Care | Douglas County, WI",
  description:
    "Patriot Lawn Care serves Superior, Duluth, South Range, Hermantown, Proctor, Oliver, Poplar, Lake Nebagamon and all Douglas County, Wisconsin with owner-operated lawn care.",
};

const areas = [
  {
    city: "Superior",
    desc: "Our hometown. Weekly mowing, debris haul-outs, small tree trimming, and winter snow removal for Superior properties.",
  },
  {
    city: "Duluth, MN",
    desc: "Right across the Blatnik Bridge. Full-season yard care for Duluth homes and businesses.",
  },
  {
    city: "South Range",
    desc: "Owner-operated lawn care for South Range residents — reliable schedules, fair pricing.",
  },
  {
    city: "Hermantown, MN",
    desc: "Newer neighborhoods and established homes — every lot treated the same.",
  },
  {
    city: "Proctor, MN",
    desc: "Mowing, seasonal cleanups, and winter driveway clearing for Proctor homeowners.",
  },
  {
    city: "Oliver",
    desc: "Small town, big attention to detail. Full yard care for Oliver properties.",
  },
  {
    city: "Poplar",
    desc: "Serving Poplar with meticulous weekly mowing and off-season yard work.",
  },
  {
    city: "Lake Nebagamon",
    desc: "Lake-country properties handled — mowing, brush clearing, and debris haul-outs.",
  },
  {
    city: "Solon Springs",
    desc: "Travel-rate service for Solon Springs. One-call partner for ongoing yard needs.",
  },
  {
    city: "Iron River",
    desc: "Reliable seasonal service for Iron River homes, cabins, and small commercial lots.",
  },
  {
    city: "Maple",
    desc: "Property care across Maple — weekly mowing, fall cleanups, and light debris work.",
  },
  {
    city: "Bennett",
    desc: "Same local-owner standard for Bennett properties, whether year-round or seasonal.",
  },
  {
    city: "Gordon",
    desc: "End-of-the-county coverage. We plan routes so Gordon properties never get forgotten.",
  },
];

export default function ServiceAreasPage() {
  return (
    <>
      {/* Hero */}
      <section
        style={{
          paddingTop: 200,
          paddingBottom: 96,
          background: "#EFE8D6",
        }}
      >
        <div className="container">
          <div className="eyebrow" style={{ marginBottom: 20 }}>Service Areas</div>
          <h1
            style={{
              fontSize: "clamp(40px, 6vw, 80px)",
              fontWeight: 800,
              letterSpacing: "-0.035em",
              lineHeight: 1.05,
              marginBottom: 20,
              maxWidth: 900,
            }}
          >
            Serving Superior &amp;
            <br />
            <span style={{ color: "#0B1F3A" }}>all Douglas County.</span>
          </h1>
          <p style={{ fontSize: 18, color: "#3A4658", maxWidth: 640 }}>
            Based in Superior, Wisconsin. We cover Douglas County, the Duluth side of the
            Twin Ports, and the small towns spread across the rest of Northwest Wisconsin.
          </p>
        </div>
      </section>

      {/* Grid of cities */}
      <section style={{ background: "#F7F3EA", paddingBottom: 112, paddingTop: 0 }}>
        <div className="container">
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(3, 1fr)",
              gap: 20,
            }}
            className="areas-grid"
          >
            {areas.map((a, i) => (
              <ScrollReveal key={a.city} delay={(i % 3) * 80}>
                <div
                  style={{
                    padding: 28,
                    border: "1.5px solid #D8CDB1",
                    borderRadius: 20,
                    background: "#F7F3EA",
                    height: "100%",
                    transition: "all 0.3s",
                  }}
                  className="area-card"
                >
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 12,
                      marginBottom: 14,
                    }}
                  >
                    <div
                      style={{
                        width: 44,
                        height: 44,
                        borderRadius: 12,
                        background: "linear-gradient(135deg, #F4EBC8 0%, #E6C97C 100%)",
                        color: "#050E1F",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                    >
                      <MapPin size={20} />
                    </div>
                    <h3
                      style={{
                        fontSize: 22,
                        fontWeight: 700,
                        letterSpacing: "-0.02em",
                      }}
                    >
                      {a.city}
                    </h3>
                  </div>
                  <p style={{ fontSize: 14.5, color: "#3A4658", lineHeight: 1.6 }}>
                    {a.desc}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>

          {/* Not sure banner */}
          <ScrollReveal>
            <div
              style={{
                marginTop: 56,
                padding: "32px 40px",
                background: "#EFE8D6",
                border: "1.5px solid #D8CDB1",
                borderRadius: 20,
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                flexWrap: "wrap",
                gap: 20,
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
                <CheckCircle2 size={32} style={{ color: "#0B1F3A", flexShrink: 0 }} />
                <div>
                  <h3 style={{ fontSize: 20, fontWeight: 800, marginBottom: 4, letterSpacing: "-0.02em" }}>
                    Don&apos;t see your city?
                  </h3>
                  <p style={{ fontSize: 15, color: "#3A4658" }}>
                    We serve most of Douglas County and nearby areas. Give us a call and ask.
                  </p>
                </div>
              </div>
              <a href="tel:+17158176026" className="btn btn-primary">
                <Phone size={16} />
                Call (715) 817-6026
              </a>
            </div>
          </ScrollReveal>
        </div>

        <style>{`
          .area-card:hover {
            border-color: #0B1F3A !important;
            transform: translateY(-4px) !important;
            box-shadow: 0 24px 48px rgba(5, 14, 31, 0.08) !important;
          }
          @media (max-width: 900px) {
            .areas-grid { grid-template-columns: 1fr 1fr !important; }
          }
          @media (max-width: 560px) {
            .areas-grid { grid-template-columns: 1fr !important; }
          }
        `}</style>
      </section>

      {/* CTA */}
      <section
        style={{
          background: "linear-gradient(135deg, #0B1F3A 0%, #050E1F 100%)",
          color: "#FFFFFF",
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
                color: "#FFFFFF",
              }}
            >
              Ready when you are.
            </h2>
            <p style={{ fontSize: 17, color: "#A4ADBE", maxWidth: 600, margin: "0 auto 36px" }}>
              Local team, local service, quick response. Get a free quote today.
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

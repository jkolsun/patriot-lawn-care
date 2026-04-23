import type { Metadata } from "next";
import ServicePage from "@/components/ServicePage";

export const metadata: Metadata = {
  title: "Seasonal Cleanups — Spring & Fall Yard Prep in Superior, WI",
  description:
    "Full spring and fall yard cleanups in Superior, WI. Leaf haul-outs, bed cleanup, debris removal, and pre/post-season prep across Douglas County.",
};

export default function SeasonalCleanupsPage() {
  return (
    <ServicePage
      eyebrow="Spring & Fall Prep"
      title="Seasonal Cleanups."
      tagline="Spring wake-ups and fall leaf haul-outs. Your yard gets properly reset for the season ahead — one visit, full transformation."
      hero="https://images.unsplash.com/photo-1634316888962-75074307f81c?w=2400&q=85"
      projectImage="https://images.unsplash.com/photo-1542838132-92c53300491e?w=1600&q=85"
      projectCaption="Fall cleanup: every leaf and stick hauled off before the first freeze"
      intro={[
        "Superior seasons are hard on a yard. Spring thaw exposes the winter's mess. Fall drops enough leaves to bury a lawn. Without a real seasonal reset, that mess compounds year after year.",
        "James does complete spring and fall cleanups: full leaf haul-outs, bed cleanup, perennial trim-back, debris removal, and light prep work. Your yard comes out of every visit ready for whatever's next.",
        "One visit. Property handled. Ready for the next season.",
      ]}
      features={[
        { title: "Spring Wake-Up", desc: "Winter debris cleared, beds edged, perennial crowns uncovered, and property prepped for the first mow." },
        { title: "Fall Leaf Haul", desc: "Full leaf pickup from lawn, beds, walkways — hauled off your property, not bagged for the curb." },
        { title: "Bed Cleanup", desc: "Dead-plant trim-back, spent annuals pulled, edges redefined, mulch lightly refreshed where needed." },
        { title: "Pre-Winter Prep", desc: "Final mow, gutters cleared from above (short ladders), beds tucked in for the freeze." },
        { title: "Debris Haul-Off", desc: "All yard waste leaves with us. Nothing staged at the curb, nothing for you to deal with." },
        { title: "Flat-Rate Pricing", desc: "Priced per visit by property size — not by the hour. You know what it costs before we start." },
      ]}
      process={[
        { title: "Walk-Through", desc: "James looks at the property, scopes the cleanup, talks through priority areas." },
        { title: "Flat Quote", desc: "One price for the whole cleanup. No ticking clock, no surprise add-ons." },
        { title: "Full-Service Visit", desc: "Right tools, right technique, the whole yard reset in a single visit." },
        { title: "Ready for the Season", desc: "Property handed back clean, debris hauled, and set up to thrive." },
      ]}
      related={[
        { title: "Lawn Care", href: "/services/lawn-care" },
        { title: "Debris Removal", href: "/services/debris-removal" },
        { title: "Snow Removal", href: "/services/snow-removal" },
      ]}
    />
  );
}

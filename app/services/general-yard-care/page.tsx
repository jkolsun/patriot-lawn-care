import type { Metadata } from "next";
import ServicePage from "@/components/ServicePage";

export const metadata: Metadata = {
  title: "General Yard Care — Superior, WI Odd Jobs",
  description:
    "General yard work in Superior, WI. Odd jobs, light hauling, touch-ups, one-off tasks — the stuff you don't have time for. Fair hourly pricing.",
};

export default function GeneralYardCarePage() {
  return (
    <ServicePage
      eyebrow="Odd Jobs + General Help"
      title="General Yard Care."
      tagline="The yard stuff you've been meaning to get to. James shows up, does the job, hauls the mess. Simple."
      hero="https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=2400&q=85"
      projectImage="https://images.unsplash.com/photo-1558904541-efa843a96f01?w=1600&q=85"
      projectCaption="Not every job fits a category. If it's in your yard, we can probably handle it."
      intro={[
        "Sometimes you just need hands. A fallen fence post, a load of firewood to move, old pavers to pull up, a neglected corner of the yard to bring back to life — nothing that fits into a weekly lawn service but needs doing.",
        "James handles one-off yard work in Superior and across Douglas County. Hourly pricing, honest estimate before we start, and cleanup always included.",
        "If it's in your yard, has a beginning and an end, and doesn't need a backhoe — we can probably handle it.",
      ]}
      features={[
        { title: "Odd Jobs + Touch-Ups", desc: "The small stuff: fix a wobbly post, re-spread displaced mulch, haul away an old grill, patch bare spots." },
        { title: "Light Hauling", desc: "Move rock, mulch, firewood, or soil around your property. Truck + trailer + labor included." },
        { title: "Small Demo + Removal", desc: "Old edging, rotten fence sections, busted retaining stones — pulled out and hauled off." },
        { title: "Property Refresh", desc: "Bring a neglected corner of the yard back to life — overgrowth cut, beds re-edged, leaves out." },
        { title: "Storm Prep + Cleanup", desc: "Before: secure loose stuff, trim back hazards. After: clear the mess, haul it out." },
        { title: "Hourly Pricing", desc: "Fair hourly rate with a minimum. You pay for the time the job actually takes." },
      ]}
      process={[
        { title: "Describe the Job", desc: "Text, call, or email — even a rough description works. Photos help." },
        { title: "Estimate on Site", desc: "Most jobs get a firm estimate in person before any work starts." },
        { title: "We Get To It", desc: "Scheduled within the week for most small jobs. Same week or next for anything bigger." },
        { title: "Cleaned + Done", desc: "Job complete, site cleaned, debris hauled, invoice sent. No loose ends." },
      ]}
      related={[
        { title: "Debris Removal", href: "/services/debris-removal" },
        { title: "Seasonal Cleanups", href: "/services/seasonal-cleanups" },
        { title: "Small Tree Trimming", href: "/services/tree-trimming" },
      ]}
    />
  );
}

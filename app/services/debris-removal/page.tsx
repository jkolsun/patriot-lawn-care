import type { Metadata } from "next";
import ServicePage from "@/components/ServicePage";

export const metadata: Metadata = {
  title: "Debris Removal — Superior, WI Yard Haul-Outs",
  description:
    "Light yard debris removal in Superior, WI. Branches, storm drop, leaves, and general junk hauled off so your property stays sharp. Fair per-load pricing.",
};

export default function DebrisRemovalPage() {
  return (
    <ServicePage
      eyebrow="Light Debris Removal"
      title="Debris Removal."
      tagline="Branches, leaves, storm drop, and general yard junk hauled off fast. You don't own a truck and a trailer — we do."
      hero="https://images.unsplash.com/photo-1542838132-92c53300491e?w=2400&q=85"
      projectImage="https://images.unsplash.com/photo-1562774053-701939374585?w=1600&q=85"
      projectCaption="Post-storm branch pile cleared and hauled — one morning, one trip, done"
      intro={[
        "Wisconsin weather drops a lot on your yard — spring branches, summer storm wreckage, fall leaves, winter limbs. Most of it isn't dangerous. All of it makes your property look neglected.",
        "James handles light yard debris: tree limbs, pruning drops, leaf piles, old mulch bags, small demo, general junk you've been meaning to get rid of. Loaded into the truck, hauled off, gone.",
        "Per-load pricing. Honest quote before we start. No dumping in your neighbor's woods.",
      ]}
      features={[
        { title: "Branches + Limbs", desc: "Light tree debris, pruning cuts, storm drop. We cut it down to manageable size and load it out." },
        { title: "Leaf + Needle Haul", desc: "Full bags or loose piles, raked from beds or blown off roofs — all of it gone." },
        { title: "General Yard Junk", desc: "Old mulch bags, broken pots, scrap wood, leftover project materials — anything manageable." },
        { title: "Post-Storm Cleanup", desc: "Priority service after bad weather. Quick turnaround to get your yard livable again." },
        { title: "Per-Load Pricing", desc: "Pay by what we haul, not by the hour. Honest and simple." },
        { title: "Responsible Disposal", desc: "Debris goes to licensed transfer / yard-waste facilities — no back-of-lot dumping." },
      ]}
      process={[
        { title: "Text a Photo", desc: "Snap a pic of the pile and text it over. That's usually enough to quote." },
        { title: "Same-Week Slot", desc: "Most jobs scheduled within the same week — sooner for storm damage." },
        { title: "We Load + Haul", desc: "Shows up, loads, takes it away. Your job is to point at the pile." },
        { title: "You Get Your Yard Back", desc: "Property swept, gone, invoice sent. No pile, no mess, no headache." },
      ]}
      related={[
        { title: "Seasonal Cleanups", href: "/services/seasonal-cleanups" },
        { title: "Small Tree Trimming", href: "/services/tree-trimming" },
        { title: "General Yard Care", href: "/services/general-yard-care" },
      ]}
    />
  );
}

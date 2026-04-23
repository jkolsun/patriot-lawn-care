import type { Metadata } from "next";
import ServicePage from "@/components/ServicePage";

export const metadata: Metadata = {
  title: "Small Tree Trimming — Superior, WI",
  description:
    "Small tree and shrub trimming in Superior, WI. Shape canopies, remove dead wood, clean up growth — done right, with the debris hauled off.",
};

export default function TreeTrimmingPage() {
  return (
    <ServicePage
      eyebrow="Small Tree + Shrub Care"
      title="Small Tree Trimming."
      tagline="Small trees and shrubs trimmed clean — dead wood cut out, canopies shaped up, the whole pile hauled off. Done in a single visit."
      hero="https://images.unsplash.com/photo-1523712999610-f77fbcfc3843?w=2400&q=85"
      projectImage="https://images.unsplash.com/photo-1562026330-c8ebdbb42d23?w=1600&q=85"
      projectCaption="Small ornamentals thinned and shaped up — healthier growth next season"
      intro={[
        "Small trees and shrubs need regular attention to stay healthy, stay the right shape, and stay out of your siding, windows, and power lines.",
        "James handles small-scale tree and shrub work — up to about 20 feet, easily reachable from the ground or a short ladder. Dead wood comes out, crossing branches get cut, canopies get shaped, and the cleanup is included.",
        "If your tree is bigger than a 20-foot ladder can reach, we'll tell you straight — that's a job for a full arborist crew. We won't take work we aren't equipped for.",
      ]}
      features={[
        { title: "Shape + Thin", desc: "Crossing branches and suckers removed, canopy opened up for light and airflow, overall shape improved." },
        { title: "Dead Wood Removal", desc: "Dead and dying branches cleared to keep the tree healthy and prevent falls." },
        { title: "Shrub Trimming", desc: "Formal or informal shrub shaping — boxwoods, lilacs, hydrangeas, junipers, you name it." },
        { title: "Clearance Cuts", desc: "Branches pulled back from siding, windows, roofs, and walkways." },
        { title: "Full Cleanup", desc: "All cuttings loaded and hauled. Your yard looks better than when we started — every time." },
        { title: "Honest Scope", desc: "If a tree is too big or too hazardous, we say so. We won't take a job we shouldn't." },
      ]}
      process={[
        { title: "Look At It", desc: "James walks the trees with you, talks through what should come off and what shouldn't." },
        { title: "Quote The Job", desc: "Flat per-tree or per-hour pricing based on scope. No surprises." },
        { title: "Clean Cuts", desc: "Proper pruning — right technique, right angles, right amount off. Trees stay healthy." },
        { title: "Haul It Off", desc: "All debris loaded and taken away. Cleanup is included, not extra." },
      ]}
      related={[
        { title: "Debris Removal", href: "/services/debris-removal" },
        { title: "Seasonal Cleanups", href: "/services/seasonal-cleanups" },
        { title: "General Yard Care", href: "/services/general-yard-care" },
      ]}
    />
  );
}

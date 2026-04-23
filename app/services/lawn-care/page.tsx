import type { Metadata } from "next";
import ServicePage from "@/components/ServicePage";

export const metadata: Metadata = {
  title: "Lawn Care — Weekly Mowing in Superior, WI",
  description:
    "Owner-operated lawn care in Superior, WI and across Douglas County. Weekly or bi-weekly mowing, trimming, edging, and cleanup. Fair pricing, reliable schedule.",
};

export default function LawnCarePage() {
  return (
    <ServicePage
      eyebrow="Weekly Lawn Care"
      title="Lawn Care."
      tagline="Weekly or bi-weekly mowing, trimming, edging, and clean blow-off. Sharp stripes, clean finish, and a yard that says you have your property dialed in."
      hero="https://images.unsplash.com/photo-1592596293506-62dbe13be8fb?w=2400&q=85"
      projectImage="https://images.unsplash.com/photo-1601551818017-8b34a82ef4dd?w=1600&q=85"
      projectCaption="Fresh stripes, sharp edges — the look of a yard that's on a real schedule"
      intro={[
        "A great property starts with a consistent lawn. Weekly or bi-weekly, James keeps your grass cut at the right height for Wisconsin's climate — never scalped, never overgrown, always even.",
        "Every visit includes precise mowing with alternating patterns to avoid ruts, line-trim around every obstacle, crisp edging along hard surfaces, and a full blow-off so nothing gets tracked into your house or driveway.",
        "Same day each week. Same owner each visit. Zero corners cut.",
      ]}
      features={[
        { title: "Precision Mowing", desc: "Correct height for cool-season Wisconsin turf, patterns alternated every visit to encourage even growth." },
        { title: "Line Trimming", desc: "Clean trim around fences, trees, rocks, mailboxes — anywhere the mower can't reach." },
        { title: "Crisp Edging", desc: "Sharp defined edges along driveways, walkways, and bed lines for that professional look." },
        { title: "Full Blow-Off", desc: "Every hard surface cleaned before we leave — no clippings left behind on drives, walks, or porches." },
        { title: "Reliable Schedule", desc: "Same day each week. You always know when we're coming — and we actually show up." },
        { title: "Seasonal Adjustments", desc: "Mowing height + frequency adjusted through the season to keep your lawn thriving from May through October." },
      ]}
      process={[
        { title: "Walk-Through", desc: "James visits your property, looks at the yard, and talks through what you actually need." },
        { title: "Honest Quote", desc: "Flat per-visit or monthly pricing. No hidden fees, no three-page proposals." },
        { title: "Scheduled Service", desc: "Reliable visits — weekly or bi-weekly — on the same day each week." },
        { title: "Ongoing Care", desc: "Adjustments through the season and a heads-up if we spot a problem brewing." },
      ]}
      related={[
        { title: "Seasonal Cleanups", href: "/services/seasonal-cleanups" },
        { title: "Debris Removal", href: "/services/debris-removal" },
        { title: "Snow Removal", href: "/services/snow-removal" },
      ]}
    />
  );
}

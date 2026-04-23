import type { Metadata } from "next";
import ServicePage from "@/components/ServicePage";

export const metadata: Metadata = {
  title: "Snow Removal — Superior, WI Driveway Clearing",
  description:
    "Winter snow removal in Superior, WI. Driveway, walkway, and walk-up clearing after Twin Ports snow events. Reliable early-morning service so you can get to work.",
};

export default function SnowRemovalPage() {
  return (
    <ServicePage
      eyebrow="Winter Service"
      title="Snow Removal."
      tagline="Superior gets 80+ inches a year. James gets your driveway clear before you need to leave for work — no scrambling, no shoveling at 5am."
      hero="https://images.unsplash.com/photo-1612892483236-52d32a0e0ac1?w=2400&q=85"
      projectImage="https://images.unsplash.com/photo-1577308856961-8e9ec50d0c67?w=1600&q=85"
      projectCaption="Driveway cleared curb-to-garage after an overnight snow event"
      intro={[
        "Winter on Lake Superior is no joke — 80+ inches a season, lake-effect dumps, and snow that rolls in on its own schedule. You need someone who actually shows up when it counts.",
        "James runs a reliable early-morning snow route for Superior homeowners. Driveways cleared, walkways salted, walk-up paths opened up — all done before you need to get out the door.",
        "Seasonal contracts or per-event pricing. Priority list fills up by mid-October — if winter service matters, get on the list early.",
      ]}
      features={[
        { title: "Driveway Clearing", desc: "Full driveway plowed or cleared curb-to-garage, including end-of-drive plow windrows from the city." },
        { title: "Walkway + Walk-Up", desc: "Front walks, side paths, and walk-up routes cleared and salted so you aren't slipping to the mailbox." },
        { title: "Early-Morning Route", desc: "Most properties cleared before 7am so your commute isn't affected." },
        { title: "Trigger-Based Service", desc: "Automatic service once accumulation hits an agreed trigger (usually 2 inches). No call needed." },
        { title: "Ice + Salt Application", desc: "Salt applied to hard surfaces where needed to keep things walkable after a storm." },
        { title: "Priority for Seasonal Contracts", desc: "Contract customers get routed first — critical in back-to-back storm weeks." },
      ]}
      process={[
        { title: "Get on the List", desc: "Sign up by mid-October. Winter routes fill up fast — especially in Superior." },
        { title: "Storm Rolls In", desc: "When accumulation hits the trigger, service is automatic. You don't need to call." },
        { title: "Cleared by Dawn", desc: "Most customers are cleared before 7am on storm mornings." },
        { title: "Stay Ahead of Winter", desc: "Consistent service through the season keeps pack-ice from forming on your drive." },
      ]}
      related={[
        { title: "Seasonal Cleanups", href: "/services/seasonal-cleanups" },
        { title: "General Yard Care", href: "/services/general-yard-care" },
        { title: "Lawn Care", href: "/services/lawn-care" },
      ]}
    />
  );
}

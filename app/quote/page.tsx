import type { Metadata } from "next";
import QuoteClient from "./QuoteClient";

export const metadata: Metadata = {
  title: "Free Quote — Patriot Lawn Care | Superior, WI",
  description:
    "Request a free landscaping quote from Patriot Lawn Care in Superior, WI. Usually back to you within 24 hours. No obligation, no pressure.",
};

export default function QuotePage() {
  return <QuoteClient />;
}

import type { Metadata } from "next";
import ContactClient from "./ContactClient";

export const metadata: Metadata = {
  title: "Contact Patriot Lawn Care — Superior, WI",
  description:
    "Contact Patriot Lawn Care for lawn care and landscaping in Superior, WI and Douglas County. Call (715) 817-6026 or email james@patriotlawncarewi.com.",
};

export default function ContactPage() {
  return <ContactClient />;
}

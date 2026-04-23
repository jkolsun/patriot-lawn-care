"use client";

import Link from "next/link";
import { Phone, Sparkles } from "lucide-react";

export default function StickyCTABar() {
  return (
    <>
      <div
        className="sticky-cta"
        style={{
          position: "fixed",
          bottom: 0,
          left: 0,
          right: 0,
          zIndex: 80,
          display: "none",
          padding: 10,
          background: "#F7F3EA",
          borderTop: "1px solid #D8CDB1",
          boxShadow: "0 -8px 24px rgba(5, 14, 31, 0.08)",
          gap: 8,
        }}
      >
        <a
          href="tel:+17158176026"
          style={{
            flex: 1,
            padding: "14px",
            background: "#0B1F3A",
            color: "#FFFFFF",
            borderRadius: 10,
            fontSize: 14,
            fontWeight: 700,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 8,
          }}
        >
          <Phone size={16} />
          Call James
        </a>
        <Link
          href="/quote"
          style={{
            flex: 1,
            padding: "14px",
            background: "#C7A352",
            color: "#0E1624",
            borderRadius: 10,
            fontSize: 14,
            fontWeight: 700,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 8,
          }}
        >
          <Sparkles size={16} />
          Free Quote
        </Link>
      </div>
      <style>{`
        @media (max-width: 768px) {
          .sticky-cta { display: flex !important; }
        }
      `}</style>
    </>
  );
}

"use client";

import Button from "@/components/ui/Button";
import { selectDeparture } from "@/utils/tripEnquiry";

/**
 * "Enquire" on a trek page departure card: selects the departure in the enquiry form on the same page
 * and scrolls to it. The #enquiry link also works before the page is interactive.
 * departure: { id, label, price, seatsLeft } as shown in the form.
 */
export default function DepartureEnquireButton({ departure }) {
  return (
    <Button
      href="#enquiry"
      size="sm"
      onClick={(e) => {
        e.preventDefault();
        selectDeparture(departure);
        document.getElementById("enquiry")?.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" });
      }}
    >
      Enquire
    </Button>
  );
}

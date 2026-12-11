import React from "react";

const BOOKING_URL = "https://calendly.com/dusan-infopartnr/45min";

export const BookCallButton: React.FC<{ className?: string }> = ({ className = "" }) => (
  <a
    href={BOOKING_URL}
    target="_blank"
    rel="noopener noreferrer"
    className={`grad-blue inline-flex items-center justify-center rounded-md px-8 py-3.5 text-base font-medium text-white shadow-[0_16px_32px_-12px_rgba(77,101,255,0.65)] transition-all duration-300 hover:-translate-y-0.5 sm:px-12 sm:py-4 ${className}`}
  >
    Book a call
  </a>
);
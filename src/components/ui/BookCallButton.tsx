import React from "react";

export const BookCallButton: React.FC<{ className?: string }> = ({ className = "" }) => {
  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    document.getElementById("book")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <a
      href="#book"
      onClick={handleClick}
      className={`grad-blue inline-flex items-center justify-center rounded-md px-12 py-5 text-xl font-medium text-white shadow-[0_16px_32px_-12px_rgba(77,101,255,0.65)] transition-all duration-300 hover:-translate-y-0.5 sm:px-16 sm:py-6 ${className}`}
    >
      Book a call
    </a>
  );
};
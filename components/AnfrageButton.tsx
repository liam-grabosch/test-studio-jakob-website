"use client";

import { openContactModal } from "./ContactModal";

/** CTA button that opens the contact modal. Used across the site. */
export function AnfrageButton({
  children = "Jetzt anfragen",
  className = "",
  dataAni,
}: {
  children?: React.ReactNode;
  className?: string;
  dataAni?: "1" | "2" | "3";
}) {
  return (
    <button
      type="button"
      onClick={openContactModal}
      data-ani={dataAni}
      className={className}
    >
      {children}
    </button>
  );
}

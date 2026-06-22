"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { openContactModal } from "./ContactModal";

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <div
      data-navbar
      className="fixed inset-x-0 top-0 z-50 border-b border-white/5 backdrop-blur-sm transition-colors duration-500"
    >
      <div className="mx-auto flex min-h-[5.5rem] w-full items-center justify-between px-[5%]">
        <Link href="/" className="shrink-0" aria-label="Studio Jakob Startseite">
          <Image
            src="/images/logo-jakob.svg"
            alt="Studio Jakob"
            width={150}
            height={40}
            className="h-8 w-auto"
            priority
          />
        </Link>

        {/* Desktop menu */}
        <nav className="hidden items-center gap-8 md:flex">
          <a
            href="#arbeit"
            className="font-medium text-white/90 transition hover:text-white"
          >
            Unsere Arbeit
          </a>
          <button
            type="button"
            onClick={openContactModal}
            className="rounded-[.4rem] border-[1.8px] border-white bg-white px-5 py-2 font-semibold text-[var(--brand-black)] transition hover:bg-[#eee]"
          >
            Jetzt anfragen
          </button>
        </nav>

        {/* Mobile hamburger */}
        <button
          className="flex h-10 w-10 flex-col items-center justify-center gap-[5px] md:hidden"
          aria-label="Menü öffnen"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <span
            className={`h-0.5 w-6 bg-white transition-transform ${open ? "translate-y-[7px] rotate-45" : ""}`}
          />
          <span
            className={`h-0.5 w-6 bg-white transition-opacity ${open ? "opacity-0" : ""}`}
          />
          <span
            className={`h-0.5 w-6 bg-white transition-transform ${open ? "-translate-y-[7px] -rotate-45" : ""}`}
          />
        </button>
      </div>

      {/* Mobile menu panel */}
      {open && (
        <nav className="flex flex-col gap-4 bg-[var(--brand-black)] px-[5%] pb-6 pt-2 md:hidden">
          <a
            href="#arbeit"
            onClick={() => setOpen(false)}
            className="font-medium text-white/90"
          >
            Unsere Arbeit
          </a>
          <button
            type="button"
            onClick={() => {
              setOpen(false);
              openContactModal();
            }}
            className="rounded-[.4rem] border-[1.8px] border-white bg-white px-5 py-2.5 font-semibold text-[var(--brand-black)]"
          >
            Jetzt anfragen
          </button>
        </nav>
      )}
    </div>
  );
}

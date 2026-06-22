import Image from "next/image";
import Link from "next/link";
import { AnfrageButton } from "./AnfrageButton";

const Chevron = () => (
  <svg
    className="h-5 w-5"
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    aria-hidden
  >
    <path
      fill="currentColor"
      d="M8.59 16.59L13.17 12L8.59 7.41L10 6l6 6l-6 6z"
    />
  </svg>
);

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[var(--brand-black)]">
      <div className="px-[5%]">
        <div className="mx-auto w-full max-w-[80rem] py-20">
          <div className="pb-20">
            <div className="flex flex-col items-center gap-12">
              <Link href="/" aria-label="Studio Jakob Startseite">
                <Image
                  src="/images/logo-jakob.svg"
                  alt="Studio Jakob"
                  width={180}
                  height={48}
                  className="h-10 w-auto"
                />
              </Link>

              <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
                <a
                  href="#prozess"
                  className="flex items-center font-medium text-white/90 transition hover:text-white"
                >
                  Unser Prozess <Chevron />
                </a>
                <a
                  href="#arbeit"
                  className="flex items-center font-medium text-white/90 transition hover:text-white"
                >
                  Unsere Arbeit <Chevron />
                </a>
                <AnfrageButton className="flex items-center font-medium text-white/90 transition hover:text-white">
                  <>
                    Jetzt eintragen <Chevron />
                  </>
                </AnfrageButton>
                <a
                  href="https://calendly.com/jonas-jakob/drehtag"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center font-medium text-white/90 transition hover:text-white"
                >
                  Calendly <Chevron />
                </a>
              </div>
            </div>
          </div>

          <div className="h-px w-full bg-white/10" />

          <div className="pt-8">
            <div className="flex justify-center py-8">
              <a
                href="https://www.grabosch.com/?ref=studiojakob.com"
                target="_blank"
                rel="noopener noreferrer"
                className="opacity-80 transition hover:opacity-100"
              >
                <Image
                  src="/images/graboschmedia-webseite.svg"
                  alt="Grabosch Media"
                  width={160}
                  height={32}
                  className="h-7 w-auto"
                />
              </a>
            </div>

            <div className="flex flex-col items-center justify-between gap-4 text-sm text-[var(--secondary-grey)] sm:flex-row">
              <div>© {year} Studio Jakob</div>
              <div className="flex gap-6">
                <Link href="/datenschutz" className="transition hover:text-white">
                  Datenschutz
                </Link>
                <Link href="/impressum" className="transition hover:text-white">
                  Impressum
                </Link>
                <Link href="/agb" className="transition hover:text-white">
                  AGB
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

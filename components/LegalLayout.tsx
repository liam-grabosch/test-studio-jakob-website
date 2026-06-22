import Link from "next/link";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";
import { ContactModal } from "./ContactModal";

/**
 * Shared layout for the legal pages (Impressum, Datenschutz, AGB).
 * Mirrors the original header64 + layout999 structure with a prose body.
 */
export function LegalLayout({
  title,
  subtitle = "Studio Jakob",
  children,
}: {
  title: string;
  subtitle?: string;
  children: React.ReactNode;
}) {
  return (
    <>
      <Navbar />
      <ContactModal />

      <main className="bg-[var(--brand-black)]">
        {/* header64 */}
        <header className="px-[5%] pt-40">
          <div className="mx-auto max-w-[80rem]">
            <h1 className="text-[clamp(2.5rem,5vw,4rem)] font-bold">{title}</h1>
            <p className="mt-4 text-2xl text-[var(--secondary-grey)]">
              {subtitle}
            </p>
            <Link
              href="/"
              className="mt-8 inline-flex items-center gap-2 rounded-[.4rem] border-[1.8px] border-white bg-white px-5 py-2 font-medium text-[var(--brand-black)] transition hover:bg-[#eee]"
            >
              ← Zurück zur Startseite
            </Link>
          </div>
        </header>

        {/* layout999 — rich text body */}
        <section className="px-[5%] py-24">
          <div className="legal-prose mx-auto max-w-3xl">{children}</div>
        </section>
      </main>

      <Footer />
    </>
  );
}

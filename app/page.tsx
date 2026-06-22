import Image from "next/image";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ContactModal } from "@/components/ContactModal";
import { ScrollReveal } from "@/components/ScrollReveal";
import { AnfrageButton } from "@/components/AnfrageButton";
import { BeispielprojekteForm } from "@/components/BeispielprojekteForm";

const BTN_WHITE =
  "inline-block rounded-[.4rem] border-[1.8px] border-white bg-white px-6 py-3 font-semibold text-[var(--brand-black)] transition hover:bg-[#eee]";

const partnerLogos = [
  "persox-logo-22.svg",
  "high-office-logo-22.svg",
  "saltybrands_logosss.avif",
  "rr_1.avif",
  "assentio-logo-22.svg",
  "sachundpartner-logo-22-min.png",
  "pgdigital-logo-22.svg",
  "impuls1-logo-22.svg",
  "ssOMS_logo_1.avif",
  "michelscom_logoss_1.avif",
  "Wiese-Dental-Logo_1.avif",
  "expect-leads_logo_1.avif",
  "Heidemannelbe-logo.avif",
  "fach.digital-logo.svg",
  "EstateAnfrage-Logo.svg",
];

export default function Home() {
  return (
    <>
      <Navbar />
      <ScrollReveal />
      <ContactModal />

      <main className="overflow-clip">
        {/* ===================== HERO (header33) ===================== */}
        <header className="relative flex min-h-screen items-center overflow-hidden">
          {/* Background video */}
          <div className="absolute inset-0 -z-10">
            <video
              autoPlay
              loop
              muted
              playsInline
              poster="/videos/Loop_1_1_1-poster-00001.jpg"
              className="h-full w-full object-cover"
            >
              <source src="/videos/Loop_1_1_1-transcode.webm" type="video/webm" />
              <source src="/videos/Loop_1_1_1-transcode.mp4" type="video/mp4" />
            </video>
            <div data-fade="1" className="absolute inset-0 bg-black/50" />
          </div>

          <div className="w-full px-[5%] pb-16 pt-32">
            {/* Headline block */}
            <div className="mx-auto max-w-3xl text-center">
              <h1
                data-ani="1"
                className="text-[clamp(2.5rem,6vw,4.3rem)] font-bold leading-[1.15] text-white"
              >
                Der Video-Partner für Recruiting-Agenturen
              </h1>
              <p
                data-ani="2"
                className="mx-auto mt-4 max-w-2xl text-xl text-[var(--secondary-grey)]"
              >
                Wir übernehmen das gesamte Fulfillment für deine Video-Testimonials und deinen Video-Content.
              </p>
              <div data-ani="3" className="mt-8 flex flex-col items-center">
                <AnfrageButton className={BTN_WHITE} />
                <span className="mt-2 text-sm text-[var(--secondary-grey)]">
                  100% unverbindlich
                </span>
              </div>
            </div>

            {/* Partner logos */}
            <div data-fade="2" className="mx-auto mt-16 max-w-4xl">
              <p className="text-center text-white">Unsere Partneragenturen</p>
              <div className="mt-6 grid grid-cols-3 place-items-center gap-8 opacity-[0.54] sm:grid-cols-5">
                {partnerLogos.map((logo) => (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    key={logo}
                    src={`/images/${logo}`}
                    alt=""
                    loading="lazy"
                    className="max-h-7 w-auto object-contain"
                  />
                ))}
              </div>
            </div>
          </div>
        </header>

        {/* ============ FEATURES (layout393) on blurred portrait ============ */}
        <section className="relative overflow-hidden bg-[var(--brand-black)]">
          {/* Blurred background portrait */}
          <div className="pointer-events-none absolute inset-0 -z-0">
            <Image
              src="/images/jonasjakob-bild-23312-min.jpg"
              alt=""
              fill
              sizes="100vw"
              className="object-cover opacity-30 blur-2xl"
            />
            <div className="absolute inset-0 bg-[var(--brand-black)]/60" />
          </div>

          <div className="relative z-10 px-[5%] py-28">
            <div className="mx-auto max-w-3xl text-center">
              <h2 className="text-[clamp(2rem,4vw,3rem)] font-semibold leading-tight">
                Wir produzieren Recruiting Filme die einfach funktionieren.{" "}
                <span className="text-[var(--secondary-grey)]">Jedes Mal.</span>
              </h2>
              <p className="mt-6 text-xl text-[var(--secondary-grey)]">
                Wir sind DER Partner für Recruiting Agenturen. Wir begleiten die
                gesamte Video-Delivery und nehmen dir so viel Arbeit ab. Unser
                gesamter Prozess ist für Recruiting Agenturen optimiert.
              </p>
            </div>

            {/* Bento grid */}
            <div className="mx-auto mt-16 grid max-w-[80rem] gap-8 lg:grid-cols-3">
              <FeatureCard
                dataAni="2"
                icon="icon-57624.svg"
                title="Videos, die zu deinen Kampagnen passen"
              >
                Unsere spezialisierte Erfahrung im Recruiting ermöglicht es uns,
                die Videos so zu erstellen, dass der Mitarbeiter ein positives
                und authentisches Bild vermittelt, ohne künstlich zu wirken.
                Unser Ansatz nutzt unser vorhandenes Wissen auch für dein
                Unternehmen, um herausragende Videos zu entwickeln, die effektiv
                mehr Bewerber anziehen.
              </FeatureCard>

              <FeatureCard
                dataAni="1"
                icon="0815-jakob.svg"
                title="Langfristiger Partner"
              >
                Als dein Video-Partner stehen wir dir zur Seite, um dein Team bei
                Videoproduktionen zu entlasten. Ideal, wenn intern Kapazitäten
                oder spezielles Know-how fehlen. Gemeinsam gestalten wir
                personalisierte Videopakete, die genau auf deine Kampagnen
                zugeschnitten sind.
              </FeatureCard>

              {/* Tall card: Deutschlandweites Netzwerk (map) */}
              <article
                data-ani="3"
                className="flex flex-col overflow-hidden rounded-xl border border-[var(--outline-box)] bg-gradient-to-b from-[var(--gradient-box-2)] to-[var(--gradient-box-1)] lg:row-span-2"
              >
                <div className="relative aspect-square w-full">
                  <Image
                    src="/images/SJ-Karte.png"
                    alt="Karte: Deutschlandweites Netzwerk von Studio Jakob"
                    fill
                    sizes="(max-width:1024px) 100vw, 33vw"
                    className="object-contain p-4"
                  />
                </div>
                <div className="flex flex-1 flex-col justify-between p-8">
                  <div>
                    <h3 className="text-2xl font-medium">
                      Deutschlandweites Netzwerk
                    </h3>
                    <p className="mt-4 text-[var(--secondary-grey)]">
                      Als All-in-One-Partner kümmern wir uns um den gesamten
                      Videoprozess, von der Terminvorbereitung bis zur
                      Auslieferung. Am Ende erhältst du ein filmreifes Video, das
                      sich perfekt in deine Marketingstrategie integriert.
                    </p>
                  </div>
                  <a
                    href="#prozess"
                    className="mt-6 inline-flex items-center gap-2 font-semibold text-white transition hover:underline"
                  >
                    Unser Prozess im Detail
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden>
                      <path d="M6 3L11 8L6 13" stroke="currentColor" strokeWidth="1.5" />
                    </svg>
                  </a>
                </div>
              </article>

              {/* Wide card: 4 Jahre Erfahrung */}
              <article
                data-ani="3"
                className="flex flex-col justify-center rounded-xl border border-[var(--outline-box)] bg-[var(--gradient-box-1)] p-8 lg:col-span-2"
              >
                <h3 className="text-2xl font-medium">
                  Über 4 Jahre Erfahrung im Recruiting
                </h3>
                <p className="mt-4 text-[var(--secondary-grey)]">
                  Wir garantieren eine schnelle Umsetzung bei höchster Qualität,
                  sodass du dich auf das konzentrieren kannst, was wirklich
                  wichtig für dein Unternehmen ist.
                </p>
              </article>
            </div>

            {/* PG Digital testimonial */}
            <div
              data-ani="1"
              className="relative mx-auto mt-8 max-w-[80rem] overflow-hidden rounded-xl border border-[var(--outline-box)] p-10 sm:p-16"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/pgdigial-logo-white.svg"
                alt="PG Digital"
                className="mb-6 h-8 w-auto"
              />
              <blockquote className="max-w-4xl text-2xl font-medium leading-snug">
                Wir arbeiten bei PG Digital bereits seit über 3 Jahren mit
                STUDIOJAKOB zusammen und produzieren gemeinsam Recruiting Videos,
                Testimonials und Social Media Content. STUDIOJAKOB kennt sich im
                Recruiting-Markt aus und gewährleistet uns eine zuverlässige und
                planbare Qualität unserer Video-Kampagnen.
              </blockquote>
              <p className="mt-6 text-xl">
                Philipp Gülpen{" "}
                <span className="text-[var(--secondary-grey)]">
                  – Geschäftsführer PG Digital GmbH
                </span>
              </p>
            </div>
          </div>
        </section>

        {/* ============== WHITE SECTION: Kundenstimmen / Arbeit ============== */}
        <div data-white-section className="bg-white text-[var(--brand-black)]">
          {/* Kundenstimmen */}
          <section id="arbeit" className="px-[5%] py-28">
            <div className="mx-auto max-w-[80rem]">
              <h2 className="text-center text-[clamp(2rem,4vw,3rem)] font-semibold">
                Kundenstimmen
              </h2>
              <div className="mt-16 grid gap-8 md:grid-cols-2">
                {[1, 2].map((i) => (
                  <VideoPlaceholder key={i} />
                ))}
              </div>
            </div>
          </section>

          {/* Unsere Arbeit */}
          <section className="px-[5%] pb-28">
            <div className="mx-auto max-w-[80rem]">
              <h2 className="text-center text-[clamp(2rem,4vw,3rem)] font-semibold">
                Unsere Arbeit
              </h2>
              <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
                {[1, 2, 3].map((i) => (
                  <VideoPlaceholder key={i} />
                ))}
              </div>

              {/* Du willst mehr sehen? */}
              <div className="mt-16 rounded-xl bg-[var(--brand-black)] p-10 text-white sm:p-16">
                <h2 className="text-[clamp(1.75rem,3vw,2.5rem)] font-semibold">
                  Du willst mehr sehen?
                </h2>
                <p className="mt-4 max-w-2xl text-[var(--secondary-grey)]">
                  Als White-Label-Dienstleister ist es für uns schwierig, Rechte
                  für Kundenprojekte zu erhalten. Wir senden dir allerdings gerne
                  weitere Beispielprojekte zu.
                </p>
                <BeispielprojekteForm />
              </div>
            </div>
          </section>
        </div>

        {/* ===================== FINAL CTA (layout1) ===================== */}
        <section className="relative overflow-hidden bg-[var(--brand-black)] px-[5%] py-28">
          <div className="mx-auto grid max-w-[80rem] items-center gap-12 lg:grid-cols-2">
            <div className="relative aspect-square w-full">
              <Image
                src="/images/SJ-Karte.png"
                alt="Karte: Studio Jakob Netzwerk"
                fill
                sizes="(max-width:1024px) 100vw, 50vw"
                className="object-contain"
              />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-[var(--brand-black)] to-transparent" />
            </div>
            <div data-ani="1" className="max-w-xl">
              <h2 className="text-[clamp(2rem,4vw,3rem)] font-semibold text-white">
                Jetzt unverbindlich anfragen und mehr erfahren
              </h2>
              <p className="mt-6 text-lg text-white/90">
                Gestalte gemeinsam mit uns eine Strategie, um zuverlässig den
                richtigen Content mit deinen Kunden erstellen zu können. Jetzt
                anfragen!
              </p>
              <div className="mt-8">
                <AnfrageButton className={BTN_WHITE} />
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}

/* ----------------------------- helpers ----------------------------- */

function FeatureCard({
  icon,
  title,
  children,
  dataAni,
}: {
  icon: string;
  title: string;
  children: React.ReactNode;
  dataAni?: "1" | "2" | "3";
}) {
  return (
    <article
      data-ani={dataAni}
      className="rounded-xl border border-[var(--outline-box)] bg-gradient-to-br from-[var(--gradient-box-2)] to-[var(--gradient-box-1)] p-8"
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={`/images/${icon}`} alt="" className="mb-6 h-20 w-auto" />
      <h3 className="text-2xl font-medium">{title}</h3>
      <p className="mt-4 text-[var(--secondary-grey)]">{children}</p>
    </article>
  );
}

function VideoPlaceholder() {
  return (
    <div className="overflow-hidden rounded-xl bg-neutral-200">
      <div className="flex aspect-video w-full items-center justify-center bg-neutral-300/60">
        <svg width="56" height="56" viewBox="0 0 24 24" fill="none" aria-hidden>
          <circle cx="12" cy="12" r="11" fill="white" opacity="0.9" />
          <path d="M10 8l6 4-6 4V8z" fill="#0d0e14" />
        </svg>
      </div>
    </div>
  );
}

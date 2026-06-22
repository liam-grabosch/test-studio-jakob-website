import type { Metadata } from "next";
import Link from "next/link";
import { LegalLayout } from "@/components/LegalLayout";

export const metadata: Metadata = {
  title: "Cookie-Einstellungen | Studio Jakob",
};

const categories = [
  {
    name: "Essenziell",
    state: "Immer aktiv",
    text: "Essenzielle Cookies ermöglichen grundlegende Funktionen und sind für die einwandfreie Funktion der Website erforderlich.",
  },
  {
    name: "Externe Medien",
    state: "Optional",
    text: "Inhalte von Videoplattformen und Social-Media-Plattformen werden standardmäßig blockiert. Wenn Cookies von externen Medien akzeptiert werden, bedarf der Zugriff auf diese Inhalte keiner manuellen Einwilligung mehr.",
  },
  {
    name: "Analytisch",
    state: "Optional",
    text: "Wir verwenden analytische Cookies, um das Website-Erlebnis für unsere Nutzer zu optimieren. Mit diesen Cookies erhalten wir Einblicke in die Nutzung unserer Website.",
  },
];

export default function CookieConsentPage() {
  return (
    <LegalLayout title="Cookie-Einstellungen">
      <div className="legal-prose">
        <p>
          Wir nutzen Cookies und andere Technologien auf unserer Website. Einige
          von ihnen sind essenziell, während andere uns helfen, diese Website
          und Ihre Erfahrung zu verbessern. Personenbezogene Daten können
          verarbeitet werden (z. B. IP-Adressen), etwa für personalisierte
          Anzeigen und Inhalte oder Anzeigen- und Inhaltsmessung. Weitere
          Informationen finden Sie in unserer{" "}
          <Link href="/datenschutz">Datenschutzerklärung</Link>.
        </p>
        <p>
          Wenn Sie unter 16 Jahre alt sind und Ihre Zustimmung zu freiwilligen
          Diensten geben möchten, müssen Sie Ihre Erziehungsberechtigten um
          Erlaubnis bitten.
        </p>

        <h2>Einwilligungspräferenzen</h2>
        <div className="not-prose mt-6 space-y-4">
          {categories.map((c) => (
            <div
              key={c.name}
              className="rounded-xl border border-[var(--outline-box)] bg-[var(--gradient-box-1)] p-6"
            >
              <div className="flex items-center justify-between gap-4">
                <h3 className="!mt-0 !mb-0 text-xl font-semibold text-white">
                  {c.name}
                </h3>
                <span className="shrink-0 rounded-full border border-[var(--outline-box)] px-3 py-1 text-sm text-[var(--secondary-grey)]">
                  {c.state}
                </span>
              </div>
              <p className="!mb-0 mt-3">{c.text}</p>
            </div>
          ))}
        </div>
      </div>
    </LegalLayout>
  );
}

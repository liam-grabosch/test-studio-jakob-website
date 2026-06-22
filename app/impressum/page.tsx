import type { Metadata } from "next";
import { LegalLayout } from "@/components/LegalLayout";
import { content } from "./content";

export const metadata: Metadata = {
  title: "Impressum | Studio Jakob",
};

export default function ImpressumPage() {
  return (
    <LegalLayout title="Impressum">
      <div dangerouslySetInnerHTML={{ __html: content }} />
    </LegalLayout>
  );
}

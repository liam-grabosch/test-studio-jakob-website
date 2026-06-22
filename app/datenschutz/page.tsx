import type { Metadata } from "next";
import { LegalLayout } from "@/components/LegalLayout";
import { content } from "./content";

export const metadata: Metadata = {
  title: "Datenschutz | Studio Jakob",
};

export default function DatenschutzPage() {
  return (
    <LegalLayout title="Datenschutz">
      <div dangerouslySetInnerHTML={{ __html: content }} />
    </LegalLayout>
  );
}

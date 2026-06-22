import type { Metadata } from "next";
import { LegalLayout } from "@/components/LegalLayout";
import { content } from "./content";

export const metadata: Metadata = {
  title: "AGB | Studio Jakob",
};

export default function AgbPage() {
  return (
    <LegalLayout title="AGB">
      <div dangerouslySetInnerHTML={{ __html: content }} />
    </LegalLayout>
  );
}

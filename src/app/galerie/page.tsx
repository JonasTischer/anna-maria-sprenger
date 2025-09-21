import { Gallery } from "../../components/Gallery";
import { ClientLayout } from "../../components/ClientLayout";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Galerie - Anne-Marie Sprenger",
  description: "Entdecken Sie die Kunstprojekte von Anne-Marie Sprenger: Schuh-Spuren, Bilder zu Psalmen, Weg Zeichen und Materialcollagen. Verschiedene Serien aus über 15 Jahren künstlerischen Schaffens.",
};

export default function GalleryPage() {
  return (
    <ClientLayout>
      <Gallery />
    </ClientLayout>
  );
}
import { Hero } from "../components/Hero";
import { GalleryPreview } from "../components/GalleryPreview";
import { ExhibitionPreview } from "../components/ExhibitionPreview";
import { ClientLayout } from "../components/ClientLayout";

export default function Home() {
  return (
    <ClientLayout>
      <Hero />
      <GalleryPreview />
      <ExhibitionPreview />
    </ClientLayout>
  );
}

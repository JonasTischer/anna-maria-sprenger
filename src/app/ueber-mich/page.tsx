import { About } from "../../components/About";
import { ClientLayout } from "../../components/ClientLayout";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Über mich - Anne-Marie Sprenger",
  description: "Erfahren Sie mehr über Anne-Marie Sprenger, bildende Künstlerin aus Lustadt. Ausbildung, künstlerischer Werdegang und Engagement in der Kunstszene.",
};

export default function AboutPage() {
  return (
    <ClientLayout>
      <About />
    </ClientLayout>
  );
}
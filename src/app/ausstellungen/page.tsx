import { Exhibitions } from "../../components/Exhibitions";
import { ClientLayout } from "../../components/ClientLayout";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Ausstellungen - Anne-Marie Sprenger",
  description: "Aktuelle und vergangene Ausstellungen von Anne-Marie Sprenger. Teilnahmen an Gruppenausstellungen, BBK Rheinland-Pfalz Events und geplante Einzelausstellungen.",
};

export default function ExhibitionsPage() {
  return (
    <ClientLayout>
      <Exhibitions />
    </ClientLayout>
  );
}
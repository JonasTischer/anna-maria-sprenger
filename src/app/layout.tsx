import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["100", "200", "300", "400", "500", "600"],
});

export const metadata: Metadata = {
  title: "Anne-Marie Sprenger - Bildende Künstlerin",
  description: "Atelier und Blog der bildenden Künstlerin Anne-Marie Sprenger aus Lustadt. Entdecken Sie Werke voller Ambivalenz, Psalm-Bilder und das Buch 'Schuhe Spuren Wege'.",
  keywords: "Bildende Kunst, Anne-Marie Sprenger, Lustadt, Atelier, Psalm-Bilder, Markus Lüpertz, BBK Rheinland-Pfalz",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="de">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className={`${poppins.variable} antialiased`} style={{ backgroundColor: "#f8edeb" }}>
        {children}
      </body>
    </html>
  );
}

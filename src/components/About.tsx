import * as React from "react";
import Image from "next/image";
import { data } from "../../data/ausstellungen";

export const About: React.FC = () => {
  return (
    <section className="py-8 col-span-10 col-start-2 col-end-12">
      <div className="text-center mb-8">
        <h1 className="text-4xl font-light text-gray-700 mb-4">Über mich</h1>
        <div className="w-24 h-0.5 bg-gray-400 mx-auto"></div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-start">
        <div className="order-2 lg:order-1">
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-light text-gray-700 mb-4">Künstlerischer Werdegang</h2>
              <p className="text-gray-600 font-light leading-relaxed mb-4">
                {data.aboutme_para1}
              </p>
              <p className="text-gray-600 font-light leading-relaxed">
                {data.aboutme_para2}
              </p>
            </div>

            <div>
              <h3 className="text-xl font-light text-gray-700 mb-3">Ausbildung & Mentoren</h3>
              <ul className="space-y-2 text-gray-600 font-light">
                <li>• Studium der Bildenden Kunst in Karlsruhe</li>
                <li>• Studium der Bildenden Kunst in Landau</li>
                <li>• Weiterbildung bei Prof. Markus Lüpertz</li>
                <li>• Ernennung zur Meisterschülerin durch Prof. Markus Lüpertz</li>
              </ul>
            </div>

            <div>
              <h3 className="text-xl font-light text-gray-700 mb-3">Künstlerische Schwerpunkte</h3>
              <ul className="space-y-2 text-gray-600 font-light">
                <li>• Werke voller Ambivalenz - bewegungsreich vibrierend und unwirklich starr</li>
                <li>• Verbindung scheinbar unvereinbarer Materialien und Formen</li>
                <li>• Transformation von Fragmenten vergangener Zeiten in zeitgenössische Formen</li>
                <li>• Ausdrucksstarke Arbeiten zwischen Vergangenheit und Zukunft</li>
              </ul>
            </div>

            <div>
              <h3 className="text-xl font-light text-gray-700 mb-3">Engagement & Mitgliedschaften</h3>
              <ul className="space-y-2 text-gray-600 font-light">
                <li>• Stellvertretende Vorsitzende des Kunstvereins Germersheim im Zeughaus</li>
                <li>• Mitglied im BBK Rheinland-Pfalz (Berufsverband Bildender Künstler)</li>
                <li>• Teilnahme an den Offenen Ateliers in Rheinland-Pfalz</li>
                <li>• Autorin des Buches &quot;Schuhe Spuren Wege&quot;</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="order-1 lg:order-2">
          <div className="space-y-6">
            <div className="relative">
              <Image
                src="/images/anne_maria.jpg"
                alt="Anne-Marie Sprenger im Atelier"
                width={500}
                height={400}
                className="w-full h-auto object-contain rounded-lg shadow-lg"
                unoptimized
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent rounded-lg"></div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};
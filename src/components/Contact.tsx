import * as React from "react";
import { data } from "../../data/ausstellungen";

export const Contact: React.FC = () => {
  return (
    <section className="py-8 col-span-10 col-start-2 col-end-12">
      <div className="text-center mb-8">
        <h1 className="text-4xl md:text-5xl font-light text-gray-700 mb-4">Kontakt</h1>
        <p className="text-gray-600 font-light max-w-2xl mx-auto leading-relaxed">
          Interesse an meinen Werken oder Fragen zu Ausstellungen? Ich freue mich über Ihre Nachricht.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
        {/* Contact Information */}
        <div
          className="bg-white rounded-lg shadow-md p-6 md:p-8"
          style={{ backgroundColor: "#fcd5ce" }}
        >
          <h2 className="text-2xl font-light text-gray-700 mb-6">Kontaktinformationen</h2>

          <div className="space-y-6">
            <div className="flex items-start">
              <div className="flex-shrink-0 w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center mr-4">
                <svg className="w-4 h-4 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </div>
              <div>
                <h3 className="text-lg font-light mb-1 text-gray-700">Atelier</h3>
                <p className="text-gray-600 font-light leading-relaxed">
                  {data.address}
                </p>
              </div>
            </div>

            <div className="flex items-start">
              <div className="flex-shrink-0 w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center mr-4">
                <svg className="w-4 h-4 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
              </div>
              <div>
                <h3 className="text-lg font-light mb-1 text-gray-700">Telefon</h3>
                <a href={`tel:${data.phone.replace(/\s/g, '')}`} className="text-gray-600 font-light hover:text-gray-800 transition-colors">
                  {data.phone}
                </a>
              </div>
            </div>

            <div className="flex items-start">
              <div className="flex-shrink-0 w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center mr-4">
                <svg className="w-4 h-4 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </div>
              <div>
                <h3 className="text-lg font-light mb-1 text-gray-700">E-Mail</h3>
                <a href={`mailto:${data.email}`} className="text-gray-600 font-light hover:text-gray-800 transition-colors">
                  {data.email}
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Contact Options */}
        <div className="bg-white rounded-lg shadow-md p-6 md:p-8">
          <h2 className="text-2xl font-light text-gray-700 mb-6">Kontakt aufnehmen</h2>

          <div className="space-y-4">
            <a
              href={`mailto:${data.email}?subject=Allgemeine Anfrage`}
              className="w-full flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50 hover:border-gray-300 transition-all group"
            >
              <div className="flex items-center">
                <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center mr-4 group-hover:bg-gray-200 transition-colors">
                  <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-light text-gray-700">Allgemeine Anfrage</h3>
                  <p className="text-sm text-gray-600 font-light">Fragen zu Werken und Projekten</p>
                </div>
              </div>
              <svg className="w-5 h-5 text-gray-400 group-hover:text-gray-600 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5l7 7-7 7" />
              </svg>
            </a>

            <a
              href={`mailto:${data.email}?subject=Anfrage zu Ausstellungen`}
              className="w-full flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50 hover:border-gray-300 transition-all group"
            >
              <div className="flex items-center">
                <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center mr-4 group-hover:bg-gray-200 transition-colors">
                  <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-light text-gray-700">Ausstellungen</h3>
                  <p className="text-sm text-gray-600 font-light">Informationen zu Ausstellungen</p>
                </div>
              </div>
              <svg className="w-5 h-5 text-gray-400 group-hover:text-gray-600 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5l7 7-7 7" />
              </svg>
            </a>

            <a
              href={`mailto:${data.email}?subject=Anfrage zu Atelierbesuch`}
              className="w-full flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50 hover:border-gray-300 transition-all group"
            >
              <div className="flex items-center">
                <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center mr-4 group-hover:bg-gray-200 transition-colors">
                  <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-light text-gray-700">Atelierbesuch</h3>
                  <p className="text-sm text-gray-600 font-light">Termin für Atelierbesichtigung</p>
                </div>
              </div>
              <svg className="w-5 h-5 text-gray-400 group-hover:text-gray-600 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5l7 7-7 7" />
              </svg>
            </a>

            <a
              href={`mailto:${data.email}?subject=Anfrage zu Auftragsarbeit`}
              className="w-full flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50 hover:border-gray-300 transition-all group"
            >
              <div className="flex items-center">
                <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center mr-4 group-hover:bg-gray-200 transition-colors">
                  <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-light text-gray-700">Auftragsarbeit</h3>
                  <p className="text-sm text-gray-600 font-light">Individuelle Kunstprojekte</p>
                </div>
              </div>
              <svg className="w-5 h-5 text-gray-400 group-hover:text-gray-600 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5l7 7-7 7" />
              </svg>
            </a>
          </div>
        </div>
      </div>

      {/* Additional Information */}
      <div className="bg-gray-50 rounded-lg p-6 md:p-8 text-center">
        <h3 className="text-xl font-light text-gray-700 mb-4">Atelierbesuche</h3>
        <p className="text-gray-600 font-light leading-relaxed mb-4 max-w-2xl mx-auto">
          Gerne können Sie mein Atelier nach Vereinbarung besuchen. Während der Offenen Ateliers in Rheinland-Pfalz sind auch spontane Besuche willkommen. Erfahren Sie mehr über meine aktuellen Projekte und sehen Sie die Entstehung neuer Werke.
        </p>
        <a
          href={`mailto:${data.email}?subject=Termin für Atelierbesuch&body=Hallo Anne-Marie Sprenger,%0D%0A%0D%0AIch interessiere mich für einen Besuch Ihres Ateliers und würde gerne einen Termin vereinbaren.%0D%0A%0D%0AMeine Kontaktdaten:%0D%0AName:%0D%0ATelefon:%0D%0A%0D%0AWann wäre ein Besuch für Sie möglich?%0D%0A%0D%0AVielen Dank!`}
          className="inline-flex items-center text-gray-600 hover:text-white hover:bg-gray-600 transition-colors font-light border border-gray-600 px-6 py-3 rounded text-sm md:text-base"
        >
          <svg className="mr-2 w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
          </svg>
          Atelierbesuch anfragen
        </a>
      </div>
    </section>
  );
};
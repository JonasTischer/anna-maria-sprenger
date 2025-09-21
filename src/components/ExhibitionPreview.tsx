"use client";

import * as React from "react";
import Link from "next/link";
import { exhibitions, data } from "../../data/ausstellungen";

export const ExhibitionPreview: React.FC = () => {
  const upcomingExhibitions = exhibitions.filter(ex => ex.type === "upcoming");
  const currentExhibitions = exhibitions.filter(ex => ex.type === "current");

  if (upcomingExhibitions.length === 0 && currentExhibitions.length === 0) {
    return (
      <section className="py-6 md:py-8 col-span-10 col-start-2 col-end-12">
        <div className="flex flex-row items-center my-6 md:my-8">
          <span className="w-full h-0.5 bg-gray-400 mr-4"></span>
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-light text-gray-700 whitespace-nowrap">Ausstellungen</h2>
          <span className="w-full h-0.5 bg-gray-400 ml-4"></span>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6 md:p-8 text-center">
          <div className="mb-4">
            <div className="inline-flex items-center justify-center w-12 h-12 bg-gray-100 rounded-full mb-4">
              <svg className="w-6 h-6 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
            </div>
            <h3 className="text-xl md:text-2xl font-light text-gray-800 mb-4">
              Keine aktuellen oder geplanten Ausstellungen
            </h3>
          </div>

          <p className="text-gray-600 font-light leading-relaxed mb-6 max-w-2xl mx-auto">
            Derzeit sind keine Ausstellungen aktiv oder geplant. Kontaktieren Sie mich gerne für Anfragen zu zukünftigen Ausstellungen oder besuchen Sie die Ausstellungsseite für vergangene Projekte.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link
              href="/ausstellungen"
              className="inline-flex items-center text-gray-600 hover:text-white hover:bg-gray-600 transition-colors font-light border border-gray-600 px-4 md:px-6 py-2 md:py-3 rounded text-sm md:text-base"
            >
              Alle Ausstellungen
              <svg
                className="ml-2 w-4 h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M9 5l7 7-7 7"
                />
              </svg>
            </Link>

            <a
              href={`mailto:${data.email}?subject=Anfrage zu Ausstellungen`}
              className="inline-flex items-center text-gray-600 hover:text-gray-800 transition-colors font-light text-sm md:text-base"
            >
              <svg className="mr-2 w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
              Kontakt für Ausstellungsanfragen
            </a>
          </div>
        </div>
      </section>
    );
  }

  const nextExhibition = upcomingExhibitions[0];
  const currentExhibition = currentExhibitions[0];

  return (
    <section className="py-6 md:py-8 col-span-10 col-start-2 col-end-12">
      <div className="flex flex-row items-center my-6 md:my-8">
        <span className="w-full h-0.5 bg-gray-400 mr-4"></span>
        <h2 className="text-2xl md:text-3xl lg:text-4xl font-light text-gray-700 whitespace-nowrap">Ausstellungen</h2>
        <span className="w-full h-0.5 bg-gray-400 ml-4"></span>
      </div>

      <div className="space-y-6 md:space-y-8">
        {/* Current Exhibition */}
        {currentExhibition && (
          <div className="bg-white rounded-lg shadow-md p-6 md:p-8 text-center border-l-4 border-blue-500">
            <div className="mb-4">
              <span className="inline-block px-3 py-1 rounded-full text-xs font-light border bg-blue-50 border-blue-200 text-blue-700 mb-2">
                Aktuell
              </span>
              <h3 className="text-xl md:text-2xl font-light text-gray-800 mb-2">
                {currentExhibition.title}
              </h3>
              <p className="text-gray-600 font-light mb-2">
                {currentExhibition.location}
              </p>
              <p className="text-lg text-gray-700 font-medium mb-4">
                {currentExhibition.date}
              </p>
            </div>

            <p className="text-gray-600 font-light leading-relaxed mb-6 max-w-2xl mx-auto">
              {currentExhibition.description}
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Link
                href="/ausstellungen"
                className="inline-flex items-center text-gray-600 hover:text-white hover:bg-gray-600 transition-colors font-light border border-gray-600 px-4 md:px-6 py-2 md:py-3 rounded text-sm md:text-base"
              >
                Alle Ausstellungen
                <svg
                  className="ml-2 w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M9 5l7 7-7 7"
                  />
                </svg>
              </Link>

              <a
                href={`mailto:${data.email}?subject=Anfrage zu ${currentExhibition.title}`}
                className="inline-flex items-center text-gray-600 hover:text-gray-800 transition-colors font-light text-sm md:text-base"
              >
                <svg className="mr-2 w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                Kontakt für Details
              </a>
            </div>
          </div>
        )}

        {/* Upcoming Exhibition */}
        {nextExhibition && (
          <div className="bg-white rounded-lg shadow-md p-6 md:p-8 text-center border-l-4 border-green-500">
            <div className="mb-4">
              <div className="inline-flex items-center justify-center w-12 h-12 bg-green-100 rounded-full mb-4">
                <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <span className="inline-block px-3 py-1 rounded-full text-xs font-light border bg-green-50 border-green-200 text-green-700 mb-2">
                Geplant
              </span>
              <h3 className="text-xl md:text-2xl font-light text-gray-800 mb-2">
                {nextExhibition.title}
              </h3>
              <p className="text-gray-600 font-light mb-2">
                {nextExhibition.location}
              </p>
              <p className="text-lg text-gray-700 font-medium mb-4">
                {nextExhibition.date}
              </p>
            </div>

            <p className="text-gray-600 font-light leading-relaxed mb-6 max-w-2xl mx-auto">
              {nextExhibition.description}
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Link
                href="/ausstellungen"
                className="inline-flex items-center text-gray-600 hover:text-white hover:bg-gray-600 transition-colors font-light border border-gray-600 px-4 md:px-6 py-2 md:py-3 rounded text-sm md:text-base"
              >
                Alle Ausstellungen
                <svg
                  className="ml-2 w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M9 5l7 7-7 7"
                  />
                </svg>
              </Link>

              <a
                href={`mailto:${data.email}?subject=Anfrage zu ${nextExhibition.title}`}
                className="inline-flex items-center text-gray-600 hover:text-gray-800 transition-colors font-light text-sm md:text-base"
              >
                <svg className="mr-2 w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                Kontakt für Details
              </a>
            </div>

            {upcomingExhibitions.length > 1 && (
              <div className="mt-6 pt-6 border-t border-gray-200">
                <p className="text-sm text-gray-500 font-light">
                  + {upcomingExhibitions.length - 1} weitere {upcomingExhibitions.length > 2 ? "Ausstellungen" : "Ausstellung"} geplant
                </p>
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
};
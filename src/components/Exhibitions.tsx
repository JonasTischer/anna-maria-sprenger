import * as React from "react";
import { exhibitions, Exhibition as ExhibitionType } from "../../data/ausstellungen";

interface ExhibitionCardProps {
  exhibition: ExhibitionType;
}

const ExhibitionCard: React.FC<ExhibitionCardProps> = ({ exhibition }) => {
  const getTypeColor = (type: string) => {
    switch (type) {
      case "upcoming":
        return "bg-green-100 text-green-800 border-green-200";
      case "current":
        return "bg-blue-100 text-blue-800 border-blue-200";
      case "past":
        return "bg-gray-100 text-gray-600 border-gray-200";
      default:
        return "bg-gray-100 text-gray-600 border-gray-200";
    }
  };

  const getTypeLabel = (type: string) => {
    switch (type) {
      case "upcoming":
        return "Geplant";
      case "current":
        return "Aktuell";
      case "past":
        return "Vergangen";
      default:
        return "";
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 hover:shadow-md transition-shadow">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div className="flex-1 min-w-0">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-2">
            <h3 className="text-lg font-light text-gray-800 truncate pr-2">
              {exhibition.title}
            </h3>
            <span className={`inline-block px-2 py-1 rounded-full text-xs font-light border whitespace-nowrap mt-1 sm:mt-0 ${getTypeColor(exhibition.type)}`}>
              {getTypeLabel(exhibition.type)}
            </span>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center sm:gap-4 text-sm text-gray-600 font-light mb-2">
            <div className="flex items-center">
              <svg className="w-3 h-3 mr-1 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              <span className="truncate">{exhibition.location}</span>
            </div>
            <div className="flex items-center">
              <svg className="w-3 h-3 mr-1 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              <span className="whitespace-nowrap">{exhibition.date}</span>
            </div>
          </div>

          {exhibition.description.length > 120 ? (
            <p className="text-sm text-gray-600 font-light leading-relaxed line-clamp-2">
              {exhibition.description}
            </p>
          ) : (
            <p className="text-sm text-gray-600 font-light leading-relaxed">
              {exhibition.description}
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export const Exhibitions: React.FC = () => {
  const upcomingExhibitions = exhibitions.filter(ex => ex.type === "upcoming");
  const currentExhibitions = exhibitions.filter(ex => ex.type === "current");
  const pastExhibitions = exhibitions.filter(ex => ex.type === "past");

  return (
    <section className="py-8 col-span-10 col-start-2 col-end-12">
      <div className="text-center mb-8">
        <h1 className="text-4xl font-light text-gray-700 mb-4">Ausstellungen</h1>
        <p className="text-gray-600 font-light max-w-2xl mx-auto">
          Übersicht über vergangene, aktuelle und geplante Ausstellungen.
          Hier finden Sie Informationen zu meinen Teilnahmen an Gruppen- und
          Einzelausstellungen sowie besonderen Projekten.
        </p>
      </div>

      {/* Upcoming Exhibitions */}
      {upcomingExhibitions.length > 0 && (
        <div className="mb-12">
          <h2 className="text-2xl font-light text-gray-700 mb-6 flex items-center">
            <svg className="w-6 h-6 mr-2 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            Geplante Ausstellungen
          </h2>
          <div className="space-y-3">
            {upcomingExhibitions.map((exhibition) => (
              <ExhibitionCard key={exhibition.id} exhibition={exhibition} />
            ))}
          </div>
        </div>
      )}

      {/* Current Exhibitions */}
      {currentExhibitions.length > 0 && (
        <div className="mb-12">
          <h2 className="text-2xl font-light text-gray-700 mb-6 flex items-center">
            <svg className="w-6 h-6 mr-2 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
            </svg>
            Aktuelle Ausstellungen
          </h2>
          <div className="space-y-3">
            {currentExhibitions.map((exhibition) => (
              <ExhibitionCard key={exhibition.id} exhibition={exhibition} />
            ))}
          </div>
        </div>
      )}

      {/* Past Exhibitions */}
      {pastExhibitions.length > 0 && (
        <div className="mb-12">
          <h2 className="text-2xl font-light text-gray-700 mb-6 flex items-center">
            <svg className="w-6 h-6 mr-2 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
            </svg>
            Vergangene Ausstellungen
          </h2>
          <div className="space-y-3">
            {pastExhibitions.map((exhibition) => (
              <ExhibitionCard key={exhibition.id} exhibition={exhibition} />
            ))}
          </div>
        </div>
      )}

      {/* Call to Action */}
      <div className="mt-12 text-center">
        <div className="bg-gray-50 p-6 rounded-lg max-w-2xl mx-auto">
          <h3 className="text-xl font-light text-gray-700 mb-3">Interesse an einer Zusammenarbeit?</h3>
          <p className="text-gray-600 font-light leading-relaxed mb-4">
            Sie planen eine Ausstellung oder suchen Künstler für Ihr Projekt?
            Ich freue mich über Anfragen für Einzel- oder Gruppenausstellungen,
            Kooperationen und besondere Kunstprojekte.
          </p>
          <a
            href="/contact"
            className="inline-block bg-gray-600 hover:bg-gray-800 text-white px-6 py-3 rounded font-light transition-colors"
          >
            Kontakt aufnehmen
          </a>
        </div>
      </div>
    </section>
  );
};
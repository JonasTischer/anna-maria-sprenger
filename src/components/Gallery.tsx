"use client";

import * as React from "react";
import { useState } from "react";
import { galleryProjects } from "../../data/ausstellungen";
import { GalleryProject } from "./GalleryProject";

export const Gallery: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>("Alle");

  const categories = ["Alle", ...Array.from(new Set(galleryProjects.map(project => project.category)))];

  const filteredProjects = selectedCategory === "Alle"
    ? galleryProjects
    : galleryProjects.filter(project => project.category === selectedCategory);

  return (
    <section className="py-8 col-span-10 col-start-2 col-end-12">
      <div className="text-center mb-8">
        <h1 className="text-4xl font-light text-gray-700 mb-4">Galerie</h1>
        <p className="text-gray-600 font-light max-w-2xl mx-auto">
          Eine Auswahl meiner künstlerischen Projekte der letzten Jahre.
          Jede Serie erforscht unterschiedliche Aspekte meiner Auseinandersetzung
          mit Materialien, Formen und deren Bedeutung.
        </p>
      </div>

      {/* Category Filter */}
      <div className="flex flex-wrap justify-center gap-2 mb-8">
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => setSelectedCategory(category)}
            className={`px-4 py-2 rounded-full text-sm font-light transition-colors ${
              selectedCategory === category
                ? "bg-gray-600 text-white"
                : "bg-gray-200 text-gray-600 hover:bg-gray-300"
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {filteredProjects.map((project) => (
          <GalleryProject key={project.id} project={project} />
        ))}
      </div>

      {filteredProjects.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-500 font-light">
            Keine Projekte in dieser Kategorie gefunden.
          </p>
        </div>
      )}

      {/* Additional Info */}
      <div className="mt-12 text-center">
        <div className="bg-gray-50 p-6 rounded-lg max-w-2xl mx-auto">
          <h3 className="text-xl font-light text-gray-700 mb-3">Interesse an einem Werk?</h3>
          <p className="text-gray-600 font-light leading-relaxed mb-4">
            Viele der hier gezeigten Arbeiten können erworben oder als Auftragsarbeit
            in ähnlicher Form angefertigt werden. Kontaktieren Sie mich gerne für
            weitere Informationen.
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
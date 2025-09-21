"use client";

import * as React from "react";
import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { galleryProjects } from "../../data/ausstellungen";
import { ImageViewer } from "./ImageViewer";

export const GalleryPreview: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<number>(0);
  const [isImageViewerOpen, setIsImageViewerOpen] = useState<boolean>(false);
  const featuredProjects = galleryProjects.slice(0, 3);

  return (
    <section className="py-6 md:py-8 col-span-10 col-start-2 col-end-12">
      <div className="flex flex-row items-center my-6 md:my-8">
        <span className="w-full h-0.5 bg-gray-400 mr-4"></span>
        <h2 className="text-2xl md:text-3xl lg:text-4xl font-light text-gray-700 whitespace-nowrap">Neueste Projekte</h2>
        <span className="w-full h-0.5 bg-gray-400 ml-4"></span>
      </div>

      {/* Featured Project Display */}
      <div className="mb-8">
        <div
          className="relative h-64 md:h-96 bg-white rounded-lg shadow-md overflow-hidden cursor-pointer group"
          onClick={() => setIsImageViewerOpen(true)}
        >
          <Image
            src={featuredProjects[selectedProject].images[0]}
            alt={featuredProjects[selectedProject].title}
            fill
            className="object-cover transition-transform group-hover:scale-105"
            unoptimized
          />
          <div className="absolute top-4 left-4">
            <span className="bg-black/70 text-white px-3 py-1 rounded-full text-sm font-light">
              {featuredProjects[selectedProject].category}
            </span>
          </div>
          <div className="absolute top-4 right-4">
            <span className="bg-black/70 text-white px-3 py-1 rounded-full text-sm font-light">
              {featuredProjects[selectedProject].year}
            </span>
          </div>
          {/* Fullscreen indicator */}
          <div className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
            <div className="bg-black/70 text-white p-2 rounded-full">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4" />
              </svg>
            </div>
          </div>
          <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-6">
            <h3 className="text-xl md:text-2xl font-light text-white mb-2">
              {featuredProjects[selectedProject].title}
            </h3>
            <p className="text-gray-200 font-light line-clamp-2">
              {featuredProjects[selectedProject].description}
            </p>
          </div>
        </div>

        {/* Project Navigation */}
        <div className="flex justify-center gap-3 mt-4">
          {featuredProjects.map((_, index) => (
            <button
              key={index}
              onClick={() => setSelectedProject(index)}
              className={`w-3 h-3 rounded-full transition-all ${
                selectedProject === index ? "bg-gray-600" : "bg-gray-300 hover:bg-gray-400"
              }`}
            />
          ))}
        </div>
      </div>

      {/* Project Thumbnails */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 mb-6 md:mb-8">
        {featuredProjects.map((project, index) => (
          <div
            key={project.id}
            className={`bg-white rounded-lg shadow-md overflow-hidden cursor-pointer transition-all hover:shadow-lg ${
              selectedProject === index ? "ring-2 ring-gray-600" : ""
            }`}
            onClick={() => setSelectedProject(index)}
          >
            <div className="relative h-32 md:h-40">
              <Image
                src={project.images[0]}
                alt={project.title}
                fill
                className="object-cover"
                unoptimized
              />
            </div>
            <div className="p-4">
              <h4 className="text-lg font-light text-gray-800 mb-1">
                {project.title}
              </h4>
              <p className="text-sm text-gray-500 mb-2">{project.category}</p>
              <p className="text-sm text-gray-600 font-light line-clamp-2">
                {project.description}
              </p>
            </div>
          </div>
        ))}
      </div>

      <div className="text-center">
        <Link
          href="/galerie"
          className="inline-flex items-center text-gray-600 hover:text-white hover:bg-gray-600 transition-colors font-light border border-gray-600 px-4 md:px-6 py-2 md:py-3 rounded text-sm md:text-base"
        >
          Alle Projekte anzeigen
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
      </div>

      {/* Image Viewer */}
      <ImageViewer
        images={featuredProjects[selectedProject].images}
        currentIndex={0}
        isOpen={isImageViewerOpen}
        onClose={() => setIsImageViewerOpen(false)}
        projectTitle={featuredProjects[selectedProject].title}
      />
    </section>
  );
};
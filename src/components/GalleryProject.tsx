"use client";

import * as React from "react";
import { useState } from "react";
import Image from "next/image";
import { GalleryProject as GalleryProjectType } from "../../data/ausstellungen";
import { ImageViewer } from "./ImageViewer";

export interface GalleryProjectProps {
  project: GalleryProjectType;
}

export const GalleryProject: React.FC<GalleryProjectProps> = ({ project }) => {
  const [selectedImage, setSelectedImage] = useState<number>(0);
  const [isExpanded, setIsExpanded] = useState<boolean>(false);
  const [isImageViewerOpen, setIsImageViewerOpen] = useState<boolean>(false);

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden">
      {/* Main Image */}
      <div
        className="relative h-64 md:h-80 cursor-pointer group"
        onClick={() => setIsImageViewerOpen(true)}
      >
        <Image
          src={project.images[selectedImage]}
          alt={`${project.title} - Bild ${selectedImage + 1}`}
          fill
          className="object-cover transition-transform group-hover:scale-105"
          unoptimized
        />
        <div className="absolute top-4 left-4">
          <span className="bg-black/70 text-white px-3 py-1 rounded-full text-sm font-light">
            {project.category}
          </span>
        </div>
        <div className="absolute top-4 right-4">
          <span className="bg-black/70 text-white px-3 py-1 rounded-full text-sm font-light">
            {project.year}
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
      </div>

      {/* Thumbnail Images */}
      {project.images.length > 1 && (
        <div className="flex gap-2 p-4 bg-gray-50">
          {project.images.map((image, index) => (
            <button
              key={index}
              onClick={() => setSelectedImage(index)}
              className={`relative w-16 h-16 rounded-lg overflow-hidden border-2 transition-all ${
                selectedImage === index ? "border-gray-600" : "border-gray-300 hover:border-gray-400"
              }`}
            >
              <Image
                src={image}
                alt={`${project.title} Vorschau ${index + 1}`}
                fill
                className="object-cover"
                unoptimized
              />
            </button>
          ))}
        </div>
      )}

      {/* Project Info */}
      <div className="p-6">
        <h3 className="text-xl font-light text-gray-800 mb-2">
          {project.title}
        </h3>

        <p className={`text-gray-600 font-light leading-relaxed mb-4 ${
          !isExpanded ? "line-clamp-3" : ""
        }`}>
          {project.description}
        </p>

        {project.description.length > 150 && (
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="text-gray-600 hover:text-gray-800 text-sm font-light underline"
          >
            {isExpanded ? "Weniger anzeigen" : "Mehr anzeigen"}
          </button>
        )}

        <div className="flex justify-between items-center mt-4 pt-4 border-t border-gray-200">
          <span className="text-sm text-gray-500">
            {project.images.length} {project.images.length === 1 ? "Werk" : "Werke"}
          </span>
          <span className="text-sm text-gray-500 font-light">
            {project.year}
          </span>
        </div>
      </div>

      {/* Image Viewer */}
      <ImageViewer
        images={project.images}
        currentIndex={selectedImage}
        isOpen={isImageViewerOpen}
        onClose={() => setIsImageViewerOpen(false)}
        projectTitle={project.title}
      />
    </div>
  );
};
"use client";

import * as React from "react";
import Image from "next/image";
import { data } from "../../data/ausstellungen";

export const Hero: React.FC = () => {
  return (
    <section className="py-4 md:py-8 col-span-10 col-start-2 col-end-12 grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
      <div className="flex flex-col justify-center order-2 lg:order-1 text-center lg:text-left">
        <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-light leading-tight mb-4">
          {data.name}
        </h1>
        <h2 className="font-extralight text-xl md:text-2xl mb-4 text-gray-700">
          {data.job}
        </h2>
        <p className="font-light text-gray-600 leading-relaxed text-sm md:text-base max-w-2xl mx-auto lg:mx-0">
          Willkommen in meinem Atelier in Lustadt. Hier verbinde ich scheinbar unvereinbare Materialien zu ausdrucksstarken Werken voller Ambivalenz - Fragmente vergangener Zeiten werden zu zeitgenössischen Formen.
        </p>
      </div>

      <div className="relative grid place-items-center order-1 lg:order-2">
        <div className="relative w-64 h-64 sm:w-72 sm:h-72 md:w-80 md:h-80 lg:w-96 lg:h-96">
          <Image
            src="/images/anne_maria.jpg"
            alt="Anne-Marie Sprenger Künstlerin"
            fill
            className="object-cover rounded-lg shadow-lg"
            unoptimized
          />
        </div>
      </div>
    </section>
  );
};
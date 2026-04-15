"use client";

import React from "react";
import Link from "next/link";

export default function OurStory() {
  return (
    <section className="relative w-full h-[50vh] md:h-screen overflow-hidden my-0 mb-16 md:mb-0">
      <Link href="/collections/all" className="absolute inset-0 z-0 cursor-pointer">
        <img
          src="/img/h7.avif"
          alt="Our Story"
          className="w-full h-full object-cover"
        />
      </Link>
      <div className="absolute inset-0 bg-black/50"></div>

      <div className="absolute inset-0 z-10 flex flex-col items-start justify-start pt-[80px] px-6 md:px-0 md:justify-normal md:top-[130px] md:left-[calc(2%+10px)] md:w-[max-content] md:max-w-[40%]">
        <h1 className="text-white text-[1.8rem] md:text-[4rem] font-bold uppercase tracking-[2px] mb-4 md:mb-8">
          Our Story
        </h1>
        <p className="text-white text-[0.95rem] md:text-[1.5rem] leading-relaxed text-left md:text-left max-w-[90%] md:max-w-full">
          ＫＡＰڑا is more than just a brand. We are a movement that blends high-end fashion with street culture. Our journey began with a simple mission - to create garments that speak to those who dare to be different.
        </p>
        <p className="text-white text-[0.95rem] md:text-[1.5rem] leading-relaxed mt-4 md:mt-5 text-left md:text-left max-w-[90%] md:max-w-full">
          From the streets to the runway, we embrace the raw energy of urban life and transform it into timeless fashion.
        </p>
      </div>
    </section>
  );
}
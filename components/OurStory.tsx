"use client";

import React from "react";
import Link from "next/link";

export default function OurStory() {
  return (
    <section className="relative w-full h-[50vh] md:h-screen overflow-hidden my-0 mb-4 md:mb-0">
      {/* Background Image - Clickable to collections */}
      <Link href="/collections/all" className="absolute inset-0 z-0 cursor-pointer">
        <img
          src="/img/h7.avif"
          alt="Our Story"
          className="w-full h-full object-cover"
        />
      </Link>
      <div className="absolute inset-0 bg-black/50"></div>

      {/* Content */}
      <div className="absolute top-[60px] md:top-[130px] left-[20px] md:left-[calc(2%+10px)] z-10 max-w-[90%] md:max-w-[40%]">
        <h1 className="text-white text-[2rem] md:text-[4rem] font-bold uppercase tracking-[2px] mb-3 md:mb-8">
          Our Story
        </h1>
        <p className="text-white text-[0.9rem] md:text-[1.4rem] leading-relaxed">
          ＫＡＰڑا is more than just a brand. We are a movement that blends high-end fashion 
          with street culture. Our journey began with a simple mission - to create garments 
          that speak to those who dare to be different. Each piece is crafted with precision, 
          passion, and purpose.
        </p>
        <p className="text-white text-[0.9rem] md:text-[1.4rem] leading-relaxed mt-3 md:mt-4">
          From the streets to the runway, we embrace the raw energy of urban life and 
          transform it into timeless fashion. Welcome to the grey area between 
          fashion and streetwear.
        </p>
      </div>
    </section>
  );
}
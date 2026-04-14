import React from "react";
import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative w-full h-screen min-h-screen overflow-hidden bg-black flex items-center justify-center">
      {/* Desktop Videos */}
      <div className="hidden md:block absolute inset-0 z-0 w-full h-full">
        <video
          className="w-full h-full object-cover"
          autoPlay
          muted
          loop
          playsInline
          poster="/img/h1.png"
        >
          <source src="/video/hoddie2.mp4" type="video/mp4" />
        </video>
        <video
          className="absolute top-0 left-0 w-1/2 h-full object-cover"
          autoPlay
          muted
          loop
          playsInline
          poster="/img/h1.png"
        >
          <source src="/video/hoodie_vid.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-black/40"></div>
      </div>

      {/* Mobile Video - hoodie_vid */}
      <div className="md:hidden absolute inset-0 z-0 w-full h-full">
        <video
          className="w-full h-full object-cover"
          autoPlay
          muted
          loop
          playsInline
          poster="/img/h1.png"
        >
          <source src="/video/hoodie_vid.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-black/40"></div>
      </div>

      {/* Overlay Content */}
      <div className="relative z-10 text-center flex flex-col items-center justify-center px-4 w-full h-full max-w-[980px] mx-auto pt-[40%] md:pt-[20%]">
        <h2 className="text-white font-heading text-[2.5rem] md:text-[5rem] font-bold uppercase tracking-[2px] leading-tight mb-6">
          Coming Soon...
        </h2>
        <Link href="/products" className="btn z-20 cursor-pointer">Shop Now</Link>
      </div>
    </section>
  );
}

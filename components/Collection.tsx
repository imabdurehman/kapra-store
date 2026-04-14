import React from "react";
import Link from "next/link";

export default function Gallery() {
  const images = [
    "/img/h1.png",
    "/img/h2.png",
    "/img/h3.png",
  ];

  return (
    <section className="bg-black py-10 w-full my-0" id="shop">
      <div className="mx-auto w-full max-w-[1200px] px-4 md:px-0">
        <h1 className="text-white text-[3rem] md:text-[7rem] font-bold mt-[10%] mb-[5%]">Our Beloved Collection</h1>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-[10px]">
          {images.map((src, idx) => (
            <div key={idx} className="relative w-full aspect-[3/4] md:aspect-[4/5] overflow-hidden group cursor-pointer">
              <img
                src={src}
                alt={`Gallery ${idx + 1}`}
                className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110 active:scale-105"
              />
              <div className="absolute inset-0 bg-black/30 flex items-end justify-center pb-[10%] md:bg-black/0 group-hover:bg-black/30 md:group-hover:bg-black/10 transition-all duration-300 group-hover:opacity-100 md:opacity-0 md:group-hover:opacity-100">
                <Link href="/products/product-14" className="btn cursor-pointer">View Product</Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
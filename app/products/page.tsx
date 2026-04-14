"use client";

import React, { useState } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function ProductsPage() {
  const products = [
    { id: 14, image: "/img/h13.avif", title: "Oversized Hoodie", price: "Rs.7,000" },
    { id: 3, image: "/img/h3.png", title: "Graphic Tee", price: "Rs.6,500" },
    { id: 4, image: "/img/h4.jpg", title: "Signature Hoodie", price: "Rs.7,500" },
    { id: 5, image: "/img/h5.jpg", title: "Premium Jacket", price: "Rs.8,500" },
    { id: 6, image: "/img/h6.jpg", title: "Urban Jacket", price: "Rs.9,500" },
    { id: 8, image: "/img/h8.avif", title: "Classic Hoodie", price: "Rs.4,500" },
    { id: 9, image: "/img/h9.avif", title: "Street Hoodie", price: "Rs.5,000" },
    { id: 10, image: "/img/h10.avif", title: "Crop Hoodie", price: "Rs.5,500" },
    { id: 11, image: "/img/h11.avif", title: "Pullover Hoodie", price: "Rs.6,000" },
    { id: 12, image: "/img/h12.avif", title: "Zip Hoodie", price: "Rs.6,500" },
    { id: 1, image: "/img/h1.png", title: "Basic Tee", price: "Rs.5,500" },
    { id: 17, image: "/img/h17.jpg", title: "Limited Edition", price: "Rs.7,500" },
  ];

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-black text-white pt-24">
        <div className="px-4 md:px-8 py-8">
          <h1 className="text-white text-[3rem] md:text-[5rem] font-bold text-center mb-[3%]">
            Products
          </h1>
          
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
            {products.map((product) => (
              <Link 
                key={product.id} 
                href={`/products/product-${product.id}`}
                className="group block"
              >
                <div className="relative aspect-[3/4] bg-zinc-900 overflow-hidden mb-3">
                  <img
                    src={product.image}
                    alt={product.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <p className="text-xl md:text-2xl font-bold text-white">{product.title}</p>
                <p className="text-xl md:text-2xl text-[#00b490] mt-1">{product.price}</p>
              </Link>
            ))}
          </div>
        </div>
      </main>
      <div className="mb-[5%]"></div>
      <Footer />
    </>
  );
}
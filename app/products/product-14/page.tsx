"use client";

import React, { useState } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function ProductDetailPage() {
  const [selectedSize, setSelectedSize] = useState<string>("M");
  const [quantity, setQuantity] = useState<number>(1);
  const [showAdded, setShowAdded] = useState(false);
  
  const sizes = [
    { size: "S", available: true },
    { size: "M", available: true },
    { size: "L", available: true },
    { size: "XL", available: false },
  ];

  const handleAddToCart = () => {
    const existingCart = localStorage.getItem("cart");
    const cart = existingCart ? JSON.parse(existingCart) : [];
    
    const existingItem = cart.find((item: any) => item.id === 14);
    if (existingItem) {
      existingItem.quantity += quantity;
    } else {
      cart.push({
        id: 14,
        title: "Oversized Hoodie",
        price: "Rs.7,000",
        image: "/img/h13.avif",
        size: selectedSize,
        quantity: quantity,
      });
    }
    
    localStorage.setItem("cart", JSON.stringify(cart));
    window.dispatchEvent(new Event("cart-updated"));
    setShowAdded(true);
    setTimeout(() => setShowAdded(false), 2000);
  };

  const relatedProducts = [
    { id: 3, image: "/img/h3.png", title: "Graphic Tee", price: "Rs.6,500" },
    { id: 4, image: "/img/h4.jpg", title: "Signature Hoodie", price: "Rs.7,500" },
    { id: 5, image: "/img/h5.jpg", title: "Premium Jacket", price: "Rs.8,500" },
  ];

  const galleryImages = [
    "/img/h14.avif",
    "/img/h15.avif",
    "/img/h16.avif",
    "/img/h17.avif",
  ];

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-black text-white pt-24">
        {/* Main Product Section */}
        <div className="px-4 md:px-8 py-8">
          <div className="flex flex-col lg:flex-row gap-8 lg:gap-16 max-w-7xl mx-auto">
            {/* Product Image */}
            <div className="w-full lg:w-1/2">
              <div className="relative aspect-[4/5] bg-zinc-900 overflow-hidden">
                <img
                  src="/img/h13.avif"
                  alt="Oversized Hoodie"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            {/* Product Info */}
            <div className="w-full lg:w-1/2 flex flex-col justify-center">
              <p className="text-base tracking-[0.2em] uppercase text-zinc-500 mb-3">ＫＡＰڑا</p>
              <h1 className="text-5xl md:text-6xl font-bold mb-6">Oversized Hoodie</h1>
              <p className="text-4xl text-white mb-8">Rs.7,000</p>
              
              <div className="mb-8">
                <p className="text-base tracking-widest uppercase text-zinc-400 mb-4">Select Size</p>
                <div className="flex gap-4">
                  {sizes.map((s) => (
                    <button
                      key={s.size}
                      onClick={() => setSelectedSize(s.size)}
                      disabled={!s.available}
                      className={`w-16 h-16 border text-lg tracking-wider uppercase transition-colors cursor-pointer ${
                        !s.available
                          ? "border-zinc-800 text-zinc-600 line-through cursor-not-allowed"
                          : selectedSize === s.size
                          ? "border-white bg-white text-black"
                          : "border-zinc-700 text-white hover:border-zinc-400"
                      }`}
                    >
                      {s.size}
                    </button>
                  ))}
                </div>
              </div>

              <div className="mb-8">
                <p className="text-base tracking-widest uppercase text-zinc-400 mb-4">Quantity</p>
                <div className="flex items-center gap-4">
                  <button 
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="w-14 h-14 border border-zinc-700 text-white hover:border-white transition-colors cursor-pointer text-2xl"
                  >
                    -
                  </button>
                  <span className="w-20 h-14 flex items-center justify-center text-white text-2xl border-x border-zinc-700">{quantity}</span>
                  <button 
                    onClick={() => setQuantity(quantity + 1)}
                    className="w-14 h-14 border border-zinc-700 text-white hover:border-white transition-colors cursor-pointer text-2xl"
                  >
                    +
                  </button>
                </div>
              </div>

              <button 
                onClick={handleAddToCart}
                className={`w-full md:w-auto py-5 px-10 font-bold uppercase tracking-widest text-lg transition-all cursor-pointer ${
                  showAdded 
                    ? "bg-white text-black" 
                    : "bg-[#2FA084] text-black hover:opacity-90"
                }`}
              >
                {showAdded ? "Added!" : "Add to Cart"}
              </button>

              <div className="border-t border-zinc-800 mt-10 pt-6">
                <p className="text-zinc-400 leading-relaxed text-xl">
                  A premium oversized hoodie crafted from heavyweight 400GSM fleece with an all-over washed effect for a worn-in look. Features a puff print logo at the front and a large graphic at the back. Finished with a double-lined hood and an embossed leather patch for a signature detail.
                </p>
              </div>

              <div className="border-t border-zinc-800 mt-8 pt-6 space-y-3">
                <p className="text-lg text-zinc-500">400GSM Heavyweight Fleece</p>
                <p className="text-lg text-zinc-500">80% Cotton / 20% Polyester</p>
                <p className="text-lg text-zinc-500">Oversized Fit</p>
                <p className="text-lg text-zinc-500">Unisex</p>
              </div>

              <div className="border-t border-zinc-800 mt-8 pt-6 space-y-3">
                <p className="text-lg text-zinc-500">Free shipping on orders above Rs.15,000</p>
                <p className="text-lg text-zinc-500">Exchanges within 7 days of delivery</p>
              </div>
            </div>
          </div>
        </div>

        {/* Image Gallery Section - 3 images row + 1 landscape */}
        <div className="py-12">
          <div className="grid grid-cols-3 gap-0">
            {galleryImages.slice(0, 3).map((img, index) => (
              <div key={index} className="relative aspect-[3/4] bg-zinc-900 overflow-hidden">
                <img
                  src={img}
                  alt={`Product View ${index + 1}`}
                  className="w-full h-full object-cover"
                />
              </div>
            ))}
          </div>
          <div className="mt-0">
            <div className="relative aspect-[16/9] md:aspect-[21/9] bg-zinc-900 overflow-hidden">
              <img
                src={galleryImages[3]}
                alt="Product View 4"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>

        {/* You May Also Like Section */}
        <div className="py-12 pb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-8 text-center">You May Also Like</h2>
          <div className="grid grid-cols-1 md:grid-cols-3">
            {relatedProducts.map((product) => (
              <Link 
                key={product.id} 
                href={`/products/product-${product.id}`}
                className="group block"
              >
                <div className="bg-[#2a2a2a] border border-[#2a2a2a] p-[5%]">
                  <div className="relative aspect-[3/4] bg-[#1a1a1a] overflow-hidden">
                    <img
                      src={product.image}
                      alt={product.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="pt-[5%] bg-[#2a2a2a] text-center">
                    <p className="text-xs tracking-[0.2em] uppercase text-zinc-400 mb-2">Kapra</p>
                    <p className="text-xl font-bold text-white">{product.title}</p>
                    <p className="text-xl text-[#00b490] mt-1">{product.price}</p>
                  </div>
                </div>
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
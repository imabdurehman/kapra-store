"use client";

import React, { useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const products = [
  { id: 14, handle: "product-14", image: "/img/h13.avif", title: "Oversized Hoodie", price: "Rs.7,000", description: "A premium oversized hoodie crafted from heavyweight 400GSM fleece with an all-over washed effect for a worn-in look. Features a puff print logo at the front and a large graphic at the back. Finished with a double-lined hood and an embossed leather patch for a signature detail.", sizes: ["S", "M", "L", "XL"], unavailableSizes: ["XL"] },
  { id: 3, handle: "product-3", image: "/img/h3.png", title: "Graphic Tee", price: "Rs.6,500", description: "Premium graphic tee with unique design. Made from 100% organic cotton for ultimate comfort and durability.", sizes: ["S", "M", "L", "XL"], unavailableSizes: [] },
  { id: 4, handle: "product-4", image: "/img/h4.jpg", title: "Signature Hoodie", price: "Rs.7,500", description: "Signature hoodie with premium finish. Features embroidered logo and fleece interior for warmth.", sizes: ["S", "M", "L", "XL"], unavailableSizes: [] },
  { id: 5, handle: "product-5", image: "/img/h5.jpg", title: "Premium Jacket", price: "Rs.8,500", description: "Premium quality jacket with modern styling. Perfect for layering and all-weather wear.", sizes: ["S", "M", "L", "XL"], unavailableSizes: ["S"] },
  { id: 6, handle: "product-6", image: "/img/h6.jpg", title: "Urban Jacket", price: "Rs.9,500", description: "Urban style jacket with sleek design. Features multiple pockets and water-resistant material.", sizes: ["S", "M", "L", "XL"], unavailableSizes: [] },
  { id: 8, handle: "product-8", image: "/img/h8.avif", title: "Classic Hoodie", price: "Rs.4,500", description: "Classic hoodie with timeless design. Soft cotton blend for everyday comfort.", sizes: ["S", "M", "L", "XL"], unavailableSizes: [] },
  { id: 9, handle: "product-9", image: "/img/h9.avif", title: "Street Hoodie", price: "Rs.5,000", description: "Street-ready hoodie with bold graphics. Perfect for urban exploration.", sizes: ["S", "M", "L", "XL"], unavailableSizes: [] },
  { id: 10, handle: "product-10", image: "/img/h10.avif", title: "Crop Hoodie", price: "Rs.5,500", description: "Trendy crop hoodie with modern fit. Great for layering with high-waist bottoms.", sizes: ["S", "M", "L", "XL"], unavailableSizes: ["L"] },
  { id: 11, handle: "product-11", image: "/img/h11.avif", title: "Pullover Hoodie", price: "Rs.6,000", description: "Classic pullover hoodie with kangaroo pocket. Cozy fleece interior for maximum comfort.", sizes: ["S", "M", "L", "XL"], unavailableSizes: [] },
  { id: 12, handle: "product-12", image: "/img/h12.avif", title: "Zip Hoodie", price: "Rs.6,500", description: "Full-zip hoodie for easy on and off. Ideal for layering and temperature control.", sizes: ["S", "M", "L", "XL"], unavailableSizes: [] },
  { id: 1, handle: "product-1", image: "/img/h1.png", title: "Basic Tee", price: "Rs.5,500", description: "Essential basic tee. Soft, breathable cotton for all-day wear.", sizes: ["S", "M", "L", "XL"], unavailableSizes: [] },
  { id: 17, handle: "product-17", image: "/img/h17.jpg", title: "Limited Edition", price: "Rs.7,500", description: "Exclusive limited edition piece. Numbered and signed for authenticity.", sizes: ["S", "M", "L", "XL"], unavailableSizes: ["S", "XL"] },
];

const galleryImages: Record<string, string[]> = {
  "product-14": ["/img/h14.avif", "/img/h15.avif", "/img/h16.avif", "/img/h17.avif"],
  "product-3": ["/img/h3.png", "/img/h4.jpg", "/img/h5.jpg", "/img/h6.jpg"],
  "product-4": ["/img/h4.jpg", "/img/h5.jpg", "/img/h6.jpg", "/img/h8.avif"],
  "default": ["/img/h1.png", "/img/h2.png", "/img/h3.png", "/img/h4.jpg"],
};

const relatedProducts = [
  { id: 3, image: "/img/h3.png", title: "Graphic Tee", price: "Rs.6,500", handle: "product-3" },
  { id: 4, image: "/img/h4.jpg", title: "Signature Hoodie", price: "Rs.7,500", handle: "product-4" },
  { id: 5, image: "/img/h5.jpg", title: "Premium Jacket", price: "Rs.8,500", handle: "product-5" },
];

export default function ProductDetailPage() {
  const params = useParams();
  const handle = params.handle as string;
  const product = products.find(p => p.handle === handle);
  
  const [selectedSize, setSelectedSize] = useState<string>("M");
  const [quantity, setQuantity] = useState<number>(1);
  const [showAdded, setShowAdded] = useState(false);

  if (!product) {
    return (
      <>
        <Navbar />
        <main className="min-h-screen bg-black text-white pt-24 flex items-center justify-center">
          <div className="text-center">
            <p className="text-zinc-500 text-xl mb-4">Product not found</p>
            <Link href="/products" className="text-[#00b490] hover:underline">
              Back to Products
            </Link>
          </div>
        </main>
        <Footer />
      </>
    );
  }

  const handleAddToCart = () => {
    const existingCart = localStorage.getItem("cart");
    const cart = existingCart ? JSON.parse(existingCart) : [];
    
    const existingItem = cart.find((item: any) => item.id === product.id);
    if (existingItem) {
      existingItem.quantity += quantity;
    } else {
      cart.push({
        id: product.id,
        title: product.title,
        price: product.price,
        image: product.image,
        size: selectedSize,
        quantity: quantity,
      });
    }
    
    localStorage.setItem("cart", JSON.stringify(cart));
    window.dispatchEvent(new Event("cart-updated"));
    window.dispatchEvent(new Event("open-cart-drawer"));
    setShowAdded(true);
    setTimeout(() => setShowAdded(false), 2000);
  };

  const gallery = galleryImages[handle] || galleryImages["default"];

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-black text-white pt-24">
        <div className="px-4 md:px-8 py-8">
          <div className="flex flex-col lg:flex-row gap-8 lg:gap-16 max-w-7xl mx-auto">
            <div className="w-full lg:w-1/2">
              <div className="relative aspect-[4/5] bg-zinc-900 overflow-hidden">
                <img
                  src={product.image}
                  alt={product.title}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            <div className="w-full lg:w-1/2 flex flex-col justify-center">
              <p className="text-base tracking-[0.2em] uppercase text-zinc-500 mb-3">ＫＡＰڑا</p>
              <h1 className="text-5xl md:text-6xl font-bold mb-6">{product.title}</h1>
              <p className="text-4xl text-white mb-8">{product.price}</p>
              
              <div className="mb-8">
                <p className="text-base tracking-widest uppercase text-zinc-400 mb-4">Select Size</p>
                <div className="flex gap-4">
                  {product.sizes.map((size) => {
                    const isUnavailable = product.unavailableSizes.includes(size);
                    return (
                      <button
                        key={size}
                        onClick={() => !isUnavailable && setSelectedSize(size)}
                        disabled={isUnavailable}
                        className={`w-16 h-16 border text-lg tracking-wider uppercase transition-all duration-200 cursor-pointer ${
                          isUnavailable
                            ? "border-zinc-800 text-zinc-600 line-through cursor-not-allowed"
                            : selectedSize === size
                            ? "border-white bg-white text-black"
                            : "border-zinc-700 text-white hover:border-white hover:bg-zinc-800"
                        }`}
                      >
                        {size}
                      </button>
                    );
                  })}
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
                  {product.description}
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

        <div className="py-12">
          <div className="grid grid-cols-3 gap-0">
            {gallery.slice(0, 3).map((img, index) => (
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
                src={gallery[3]}
                alt="Product View 4"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>

        <div className="py-12 pb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-8 text-center">You May Also Like</h2>
          <div className="grid grid-cols-1 md:grid-cols-3">
            {relatedProducts.map((rp) => (
              <Link 
                key={rp.id} 
                href={`/products/${rp.handle}`}
                className="group block"
              >
                <div className="bg-[#2a2a2a] border border-[#2a2a2a] p-[5%]">
                  <div className="relative aspect-[3/4] bg-[#1a1a1a] overflow-hidden">
                    <img
                      src={rp.image}
                      alt={rp.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="pt-[5%] bg-[#2a2a2a] text-center">
                    <p className="text-xs tracking-[0.2em] uppercase text-zinc-400 mb-2">Kapra</p>
                    <p className="text-xl font-bold text-white">{rp.title}</p>
                    <p className="text-xl text-[#00b490] mt-1">{rp.price}</p>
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
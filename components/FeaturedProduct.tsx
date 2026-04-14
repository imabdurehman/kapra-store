"use client";

import React, { useState } from "react";
import Link from "next/link";

export default function FeaturedProduct() {
  const [quantity, setQuantity] = useState(1);
  const [selectedSize, setSelectedSize] = useState("M");
  const [showAdded, setShowAdded] = useState(false);
  
  const products = [
    {
      id: 1,
      image: "/img/h4.jpg",
      title: "Signature Hoodie",
      price: "Rs.12,500.00",
      oldPrice: "Rs.15,000.00",
      description: "Experience the pinnacle of comfort and style. Our Signature Hoodie is cut from heavyweight premium cotton.",
    },
  ];

  const handleAddToCart = () => {
    const product = products[0];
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

  return (
    <section className="bg-black py-0 md:py-0 w-full overflow-hidden">
      <div className="page-width">
        <h1 className="text-white text-[5rem] md:text-[7rem] font-bold mt-[10%] text-center uppercase mb-[10%]">Featured Product</h1>
        <div className="flex flex-col">
          {products.map((product) => (
            <div key={product.id} className="flex flex-col md:flex-row items-center gap-10 md:gap-16 mb-[10%]">
              <div className="w-full md:w-1/2 group">
                <Link href="/products/signature-hoodie">
                  <div className="relative aspect-[4/5] bg-[#0a0a0a] overflow-hidden cursor-pointer">
                    <img
                      src={product.image}
                      alt={product.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </Link>
              </div>
              <div className="w-full md:w-1/2 flex flex-col justify-center text-left">
                <h3 className="font-heading text-white text-[2rem] md:text-[2.8rem] font-semibold mb-2 uppercase tracking-[1px]">
                  {product.title}
                </h3>
                <div className="text-[1.8rem] text-brand font-bold mb-6">
                  {product.price} <span className="line-through text-gray-500 font-normal text-[1.4rem] ml-2">{product.oldPrice}</span>
                </div>
                <div className="text-[1.6rem] text-[#a9a9a9] mb-4 leading-[1.8] font-sans">
                  {product.description}
                </div>

                {/* Size Buttons */}
                <div className="flex flex-wrap gap-3 mb-6 items-center">
                  <span className="text-white text-sm uppercase tracking-wider">Size:</span>
                  {["S", "M", "L", "XL"].map((size) => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={`w-16 h-16 border text-xl transition-all duration-200 cursor-pointer ${
                        selectedSize === size 
                          ? "border-white bg-white text-black" 
                          : "border-zinc-700 text-white hover:border-white hover:bg-zinc-800"
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>

                {/* Quantity & Add to Cart */}
                <div className="flex flex-col gap-4">
                  <div className="flex items-center gap-3">
                    <span className="text-white text-sm uppercase tracking-wider">Quantity:</span>
                    <div className="flex items-center border border-zinc-700">
                      <button 
                        onClick={() => setQuantity(Math.max(1, quantity - 1))}
                        className="w-12 h-12 text-white hover:text-[#00b490]"
                      >-</button>
                      <span className="w-12 h-12 flex items-center justify-center text-white border-x border-zinc-700">{quantity}</span>
                      <button 
                        onClick={() => setQuantity(quantity + 1)}
                        className="w-12 h-12 text-white hover:text-[#00b490]"
                      >+</button>
                    </div>
                  </div>
                  <button 
                    onClick={handleAddToCart}
                    className={`btn w-full sm:w-auto ${showAdded ? 'bg-white text-black' : ''}`}
                  >
                    {showAdded ? "Added!" : "Add to Cart"}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

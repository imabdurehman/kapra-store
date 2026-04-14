"use client";

import { useState } from "react";

type Variant = {
  id: string;
  title: string;
  availableForSale: boolean;
  price: { amount: string };
};

export default function AddToCartButton({
  variants,
  productTitle,
  productPrice,
  productImage,
  productId,
}: {
  variants: Variant[];
  productTitle: string;
  productPrice: string;
  productImage: string;
  productId: number;
}) {
  const [selectedVariant, setSelectedVariant] = useState<Variant | null>(
    variants.find((v) => v.availableForSale) || variants[0] || null
  );
  const [isLoading, setIsLoading] = useState(false);
  const [showAdded, setShowAdded] = useState(false);

  if (!variants || variants.length === 0) {
    return <button className="btn w-full opacity-50 cursor-not-allowed" disabled>Out of Stock</button>;
  }

  const handleAddToCart = () => {
    if (!selectedVariant) return;
    setIsLoading(true);
    
    setTimeout(() => {
      const existingCart = localStorage.getItem("cart");
      const cart = existingCart ? JSON.parse(existingCart) : [];
      
      const existingItem = cart.find((item: any) => item.id === productId);
      if (existingItem) {
        existingItem.quantity += 1;
      } else {
        cart.push({
          id: productId,
          title: productTitle,
          price: productPrice,
          image: productImage,
          quantity: 1,
        });
      }
      
      localStorage.setItem("cart", JSON.stringify(cart));
      window.dispatchEvent(new Event("cart-updated"));
      setIsLoading(false);
      setShowAdded(true);
      setTimeout(() => setShowAdded(false), 2000);
    }, 300);
  };

  return (
    <div className="flex flex-col gap-6">
      {/* Size Selector */}
      <div className="flex flex-wrap gap-3">
        {variants.map((variant) => (
          <button
            key={variant.id}
            onClick={() => setSelectedVariant(variant)}
            disabled={!variant.availableForSale}
            className={`px-4 py-2 border text-sm tracking-wider uppercase transition-colors cursor-pointer ${
              !variant.availableForSale
                ? "border-zinc-800 text-zinc-600 line-through cursor-not-allowed"
                : selectedVariant?.id === variant.id
                ? "border-white bg-white text-black"
                : "border-zinc-700 text-zinc-300 hover:border-zinc-400"
            }`}
          >
            {variant.title}
          </button>
        ))}
      </div>

      {/* Add to Cart Button */}
      <button
        onClick={handleAddToCart}
        disabled={!selectedVariant?.availableForSale || isLoading}
        className={`w-full py-4 font-bold uppercase tracking-widest text-sm transition-all cursor-pointer ${
          showAdded 
            ? "bg-white text-black" 
            : "bg-[#2FA084] text-black hover:opacity-90"
        }`}
      >
        {showAdded
          ? "Added!"
          : isLoading
          ? "Adding..."
          : !selectedVariant?.availableForSale
          ? "Sold Out"
          : "Add to Cart"}
      </button>
    </div>
  );
}
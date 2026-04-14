"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

type CartItem = {
  id: number;
  title: string;
  price: string;
  image: string;
  quantity: number;
};

export default function CartPage() {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const loadCart = () => {
      const savedCart = localStorage.getItem("cart");
      if (savedCart) {
        try {
          setCartItems(JSON.parse(savedCart));
        } catch {
          setCartItems([]);
        }
      }
      setIsLoaded(true);
    };

    loadCart();

    const handleCartUpdate = () => {
      const savedCart = localStorage.getItem("cart");
      if (savedCart) {
        try {
          setCartItems(JSON.parse(savedCart));
        } catch {
          setCartItems([]);
        }
      } else {
        setCartItems([]);
      }
    };

    window.addEventListener("cart-updated", handleCartUpdate);
    return () => window.removeEventListener("cart-updated", handleCartUpdate);
  }, []);

  const removeFromCart = (id: number) => {
    const updatedCart = cartItems.filter(item => item.id !== id);
    setCartItems(updatedCart);
    localStorage.setItem("cart", JSON.stringify(updatedCart));
    window.dispatchEvent(new Event("cart-updated"));
  };

  const updateQuantity = (id: number, delta: number) => {
    const updatedCart = cartItems.map(item => {
      if (item.id === id) {
        const newQty = item.quantity + delta;
        if (newQty < 1) return item;
        return { ...item, quantity: newQty };
      }
      return item;
    });
    setCartItems(updatedCart);
    localStorage.setItem("cart", JSON.stringify(updatedCart));
    window.dispatchEvent(new Event("cart-updated"));
  };

  const total = cartItems.reduce((sum, item) => {
    const price = parseFloat(item.price.replace(/[Rs.,]/g, ""));
    return sum + (price * item.quantity);
  }, 0);

  if (!isLoaded) {
    return (
      <>
        <Navbar />
        <main className="min-h-screen bg-black text-white pt-24">
          <div className="px-6 md:px-12 py-12 max-w-4xl mx-auto">
            <h1 className="font-heading text-white text-[3rem] md:text-[4rem] font-bold text-center mb-10">Shopping Cart</h1>
            <div className="text-center py-20">
              <p className="text-zinc-400 text-xl">Loading...</p>
            </div>
          </div>
        </main>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-black text-white pt-24">
        <div className="px-6 md:px-12 py-12 max-w-4xl mx-auto">
          <h1 className="font-heading text-white text-[3rem] md:text-[4rem] font-bold text-center mb-10">Shopping Cart</h1>
          
          {cartItems.length === 0 ? (
            <div className="text-center py-20">
              <p className="text-zinc-400 text-xl mb-8">Your cart is empty</p>
              <Link href="/products" className="font-heading bg-[#2FA084] text-black py-3 px-8 font-light hover:opacity-80 transition-opacity cursor-pointer inline-block min-w-[200px]">
                Continue Shopping
              </Link>
            </div>
          ) : (
            <div className="space-y-6">
              {cartItems.map((item) => (
                <div key={item.id} className="flex items-center gap-6 bg-[#1a1a1a] p-4 rounded-lg">
                  <img src={item.image} alt={item.title} className="w-24 h-24 object-cover rounded" />
                  <div className="flex-1">
                    <h3 className="font-heading text-white text-xl">{item.title}</h3>
                    <p className="text-[#2FA084] text-lg">{item.price}</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <button 
                      onClick={() => updateQuantity(item.id, -1)}
                      className="w-8 h-8 border border-zinc-700 text-white hover:border-white transition-colors cursor-pointer flex items-center justify-center"
                    >
                      -
                    </button>
                    <span className="text-white w-8 text-center flex items-center justify-center">{item.quantity}</span>
                    <button 
                      onClick={() => updateQuantity(item.id, 1)}
                      className="w-8 h-8 border border-zinc-700 text-white hover:border-white transition-colors cursor-pointer flex items-center justify-center"
                    >
                      +
                    </button>
                  </div>
                  <button 
                    onClick={() => removeFromCart(item.id)}
                    className="text-zinc-400 hover:text-white transition-colors cursor-pointer"
                  >
                    ✕
                  </button>
                </div>
              ))}
              
              <div className="border-t border-zinc-800 pt-6 mt-8">
                <div className="flex justify-between items-center mb-6">
                  <span className="text-white text-xl">Total</span>
                  <span className="text-[#2FA084] text-2xl font-bold">Rs.{total.toLocaleString()}</span>
                </div>
                <button className="font-heading bg-[#2FA084] text-black py-4 px-8 font-light hover:opacity-80 transition-opacity cursor-pointer w-full md:w-auto">
                  Checkout
                </button>
              </div>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}
"use client";

import React, { useState, useEffect } from "react";

type CartItem = {
  id: number;
  title: string;
  price: string;
  image: string;
  quantity: number;
  size?: string;
};

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function CartDrawer({ isOpen, onClose }: CartDrawerProps) {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);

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

  if (!isOpen) return null;

  return (
    <>
      <div 
        className="fixed inset-0 bg-black/60 z-[70] transition-opacity"
        onClick={onClose}
      />
      <div className="fixed top-0 right-0 h-full w-full md:w-[450px] lg:w-[550px] bg-[#0a0a0a] z-[80] transform transition-transform duration-300 ease-out overflow-hidden flex flex-col">
        <div className="flex items-center justify-between p-5 border-b border-zinc-800">
          <h2 className="font-heading text-white text-2xl lg:text-3xl font-bold">Shopping Cart</h2>
          <button 
            onClick={onClose}
            className="text-[#2FA084] hover:opacity-80 transition-opacity p-2 cursor-pointer"
          >
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-5">
          {cartItems.length === 0 ? (
            <div className="text-center py-16">
              <p className="text-zinc-400 text-xl lg:text-2xl">Your cart is empty</p>
            </div>
          ) : (
            <div className="space-y-5">
              {cartItems.map((item) => (
                <div key={item.id} className="flex gap-5 bg-[#1a1a1a] p-4">
                  <div className="w-24 h-24 flex-shrink-0 bg-zinc-800">
                    <img 
                      src={item.image} 
                      alt={item.title} 
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-heading text-white text-lg lg:text-xl truncate">{item.title}</h3>
                    {item.size && (
                      <p className="text-zinc-500 text-sm lg:text-base">Size: {item.size}</p>
                    )}
                    <p className="text-[#2FA084] text-lg lg:text-xl">{item.price}</p>
                    <div className="flex items-center gap-3 mt-3">
                      <button 
                        onClick={() => updateQuantity(item.id, -1)}
                        className="w-8 h-8 border border-zinc-700 text-white hover:border-white transition-colors cursor-pointer flex items-center justify-center text-lg"
                      >
                        -
                      </button>
                      <span className="text-white text-base lg:text-lg w-8 text-center">{item.quantity}</span>
                      <button 
                        onClick={() => updateQuantity(item.id, 1)}
                        className="w-8 h-8 border border-zinc-700 text-white hover:border-white transition-colors cursor-pointer flex items-center justify-center text-lg"
                      >
                        +
                      </button>
                    </div>
                  </div>
                  <button 
                    onClick={() => removeFromCart(item.id)}
                    className="text-zinc-400 hover:text-red-500 transition-colors self-start cursor-pointer"
                  >
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 6h18M19 6v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6m3 0V4a2 2 0 012-2h4a2 2 0 012 2v2m-5 5v6m4-6v6" />
                    </svg>
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {cartItems.length > 0 && (
          <div className="border-t border-zinc-800 p-5 space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-white text-xl lg:text-2xl">Total</span>
              <span className="text-[#2FA084] text-2xl lg:text-3xl font-bold">Rs.{total.toLocaleString()}</span>
            </div>
            <button className="font-heading bg-[#2FA084] text-black py-4 px-6 w-full font-bold hover:opacity-80 transition-opacity cursor-pointer text-lg lg:text-xl">
              Checkout
            </button>
          </div>
        )}
      </div>
    </>
  );
}
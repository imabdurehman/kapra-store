"use client";

import React, { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import CartDrawer from "./CartDrawer";

export default function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isMounted, setIsMounted] = useState(false);
  const [cartCount, setCartCount] = useState(0);
  const [scrolled, setScrolled] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);

  const updateCartCount = useCallback(() => {
    const savedCart = localStorage.getItem("cart");
    if (savedCart) {
      const items = JSON.parse(savedCart);
      setCartCount(items.reduce((sum: number, item: { quantity: number }) => sum + item.quantity, 0));
    } else {
      setCartCount(0);
    }
  }, []);

  useEffect(() => {
    const openCartDrawer = () => setIsCartOpen(true);
    
    setIsMounted(true);
    updateCartCount();
    window.addEventListener("cart-updated", updateCartCount);
    window.addEventListener("open-cart-drawer", openCartDrawer);
    
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    handleScroll();
    
    return () => {
      window.removeEventListener("cart-updated", updateCartCount);
      window.removeEventListener("open-cart-drawer", openCartDrawer);
      window.removeEventListener("scroll", handleScroll);
    };
  }, [updateCartCount]);

  const closeMenu = () => setIsMobileMenuOpen(false);

  if (!isMounted) {
    return (
      <header className="fixed top-0 left-0 right-0 z-50 bg-transparent transition-colors duration-300">
        <div className="page-width flex items-center justify-between min-h-[60px]">
          <div className="w-6 h-8"></div>
          <Link href="/" className="absolute left-1/2 transform -translate-x-1/2 flex justify-center items-center py-[10px]">
            <span className="font-heading text-white text-[2rem] font-bold tracking-wider">
              ＫＡＰڑا
            </span>
          </Link>
          <div className="flex items-center gap-6">
            <div className="w-9 h-9"></div>
          </div>
        </div>
      </header>
    );
  }

  return (
    <>
      <header className={`fixed top-0 left-0 right-0 z-[60] transition-colors duration-300 ${scrolled ? 'bg-black' : 'bg-transparent'}`}>
        <div className="page-width flex items-center justify-between min-h-[60px]">
          <button
            className="relative w-10 h-10 flex flex-col justify-center items-center gap-1 cursor-pointer hover:opacity-80 transition-opacity"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-expanded={isMobileMenuOpen}
            aria-label={isMobileMenuOpen ? "Close menu" : "Menu"}
          >
            <span className={`block h-[2px] w-6 bg-[#00b490] transition-all duration-300 ${isMobileMenuOpen ? 'rotate-45 translate-y-[5px]' : ''}`}></span>
            <span className={`block h-[2px] w-6 bg-[#00b490] transition-all duration-300 ${isMobileMenuOpen ? 'opacity-0' : ''}`}></span>
            <span className={`block h-[2px] w-6 bg-[#00b490] transition-all duration-300 ${isMobileMenuOpen ? '-rotate-45 -translate-y-[5px]' : ''}`}></span>
          </button>

          <Link href="/" className="absolute left-1/2 transform -translate-x-1/2 flex justify-center items-center py-[10px]">
            <span className="font-heading text-white text-[2rem] font-bold tracking-wider">
              ＫＡＰڑا
            </span>
          </Link>

          <div className="flex items-center gap-6">
            <button 
              onClick={() => setIsCartOpen(true)}
              className="relative flex justify-center items-center w-9 h-9 cursor-pointer hover:opacity-80 transition-opacity"
              aria-label="Cart"
            >
              <svg
                className="w-[32px] h-[38px] pointer-events-none"
                viewBox="0 0 32 32"
                fill="#00b490"
              >
                <path d="M16 2.5a6.5 6.5 0 0 0-6.49 6.22l-.01.28h-5v14.5a6 6 0 0 0 5.76 6h11.48a6 6 0 0 0 5.99-5.77l.01-.23V9h-5v-.28A6.5 6.5 0 0 0 16 2.5Zm-4.5 6.5V9a4.5 4.5 0 1 1 9 0v.28h-9ZM6.5 11h19v12.5a4 4 0 0 1-3.8 4h-11.4a4 4 0 0 1-4-3.8V11Z" />
              </svg>
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-[#2FA084] text-black text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </header>

      {isMobileMenuOpen && (
        <>
          <div 
            className="fixed inset-0 bg-black/90 z-40"
            onClick={closeMenu}
          />
          <div className="fixed inset-0 z-50 overflow-y-auto [&::-webkit-scrollbar]:hidden [&]:-ms-overflow-style:none [&]:scrollbar-width:none">
            <div className="flex flex-col items-center pt-[80px] md:pt-[100px] pb-[10%] px-6 min-h-screen">
              <nav className="flex flex-col items-center gap-6 md:gap-8 w-full">
                <Link 
                  href="/" 
                  onClick={closeMenu}
                  className="text-[#FFFFFF] text-[1.8rem] md:text-[2.5rem] font-heading font-bold py-2"
                >
                  Home
                </Link>
                <Link 
                  href="/products" 
                  onClick={closeMenu}
                  className="text-[#FFFFFF] text-[1.8rem] md:text-[2.5rem] font-heading font-bold"
                >
                  Products
                </Link>
                <Link 
                  href="/contact" 
                  onClick={closeMenu}
                  className="text-[#FFFFFF] text-[1.8rem] md:text-[2.5rem] font-heading font-bold"
                >
                  Contact
                </Link>
                
                <div className="text-center">
                  <div className="flex flex-col gap-4 md:gap-6">
                    <Link 
                      href="/login" 
                      onClick={closeMenu}
                      className="text-[#FFFFFF] text-[1.2rem] md:text-[1.4rem] font-heading font-medium"
                    >
                      Login
                    </Link>
                    <Link 
                      href="/create-account" 
                      onClick={closeMenu}
                      className="text-[#FFFFFF] text-[1.2rem] md:text-[1.4rem] font-heading font-medium"
                    >
                      Create Account
                    </Link>
                  </div>
                </div>

                <div className="text-center">
                  <div className="flex flex-col gap-4 md:gap-6">
                    <Link 
                      href="/policies/privacy-policy" 
                      onClick={closeMenu}
                      className="text-[#FFFFFF] text-[1.2rem] md:text-[1.4rem] font-heading font-medium"
                    >
                      Privacy
                    </Link>
                    <Link 
                      href="/policies/refund-policy" 
                      onClick={closeMenu}
                      className="text-[#FFFFFF] text-[1.2rem] md:text-[1.4rem] font-heading font-medium"
                    >
                      Refund
                    </Link>
                    <Link 
                      href="/policies/shipping-policy" 
                      onClick={closeMenu}
                      className="text-[#FFFFFF] text-[1.2rem] md:text-[1.4rem] font-heading font-medium"
                    >
                      Shipping
                    </Link>
                    <Link 
                      href="/policies/terms-of-service" 
                      onClick={closeMenu}
                      className="text-[#FFFFFF] text-[1.2rem] md:text-[1.4rem] font-heading font-medium"
                    >
                      Terms
                    </Link>
                  </div>
                </div>
              </nav>

              <div className="w-full max-w-md mt-8 flex flex-col items-center gap-4">
                <a 
                  href="https://instagram.com" 
                  target="_blank" 
                  rel="noreferrer"
                  className="hover:opacity-80 transition-opacity"
                >
                  <svg 
                    className="w-8 h-8" 
                    fill="#00b490" 
                    viewBox="0 0 24 24"
                  >
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.069-4.85.069-3.204 0-3.584-.012-4.849-.069-3.225-.149-4.771-1.664-4.919-4.919-.058-1.265-.069-1.644-.069-4.849 0-3.204.012-3.584.069-4.849.149-3.226 1.664-4.771 4.919-4.919 1.266-.058 1.644-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                  </svg>
                </a>
                <div className="relative w-full">
                  <input
                    type="text"
                    placeholder="Search products..."
                    className="w-full bg-transparent border-2 border-[#2FA084] text-white px-4 py-3 focus:outline-none placeholder-zinc-500 pr-12"
                  />
                  <svg 
                    className="absolute right-4 top-1/2 transform -translate-y-1/2 w-5 h-5" 
                    fill="#2FA084" 
                    viewBox="0 0 24 24"
                  >
                    <path d="M15.5 14h-.79l-.28-.27C15.41 12.59 16 11.11 16 9.5 16 5.91 13.09 3 9.5 3S3 5.91 3 9.5 5.91 16 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"/>
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </>
      )}

      <CartDrawer isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
    </>
  );
}
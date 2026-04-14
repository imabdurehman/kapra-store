"use client";

import React from "react";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-[#0a0a0a] text-[#a9a9a9] pt-16 pb-8 font-sans">
      <div className="page-width">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-16 text-center md:text-left">
          {/* Quick Links */}
          <div className="flex flex-col gap-4">
            <h4 className="font-heading text-white text-[1.8rem] font-semibold mb-2">POLICIES</h4>
            <Link href="/policies/privacy-policy" className="hover:text-white transition-colors duration-200 text-[1.3rem] md:text-[1.4rem]">Privacy Policy</Link>
            <Link href="/policies/refund-policy" className="hover:text-white transition-colors duration-200 text-[1.3rem] md:text-[1.4rem]">Refund Policy</Link>
            <Link href="/policies/shipping-policy" className="hover:text-white transition-colors duration-200 text-[1.3rem] md:text-[1.4rem]">Shipping Policy</Link>
            <Link href="/policies/terms-of-service" className="hover:text-white transition-colors duration-200 text-[1.3rem] md:text-[1.4rem]">Terms of Service</Link>
          </div>

          {/* Social */}
          <div className="flex flex-col gap-4 items-center md:items-start">
            <h4 className="font-heading text-white text-[1.8rem] font-semibold mb-2">CONNECT</h4>
            <Link href="https://instagram.com" target="_blank" rel="noreferrer" className="hover:text-white transition-colors duration-200 flex items-center gap-2 text-[1.3rem] md:text-[1.4rem]">
              <svg className="w-5 h-5" fill="#00b490" viewBox="0 0 24 24">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.069-4.85.069-3.204 0-3.584-.012-4.849-.069-3.225-.149-4.771-1.664-4.919-4.919-.058-1.265-.069-1.644-.069-4.849 0-3.204.012-3.584.069-4.849.149-3.226 1.664-4.771 4.919-4.919 1.266-.058 1.644-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
              </svg>
              Instagram
            </Link>
            <Link href="https://facebook.com" target="_blank" rel="noreferrer" className="hover:text-white transition-colors duration-200 flex items-center gap-2 text-[1.3rem] md:text-[1.4rem]">
              <svg className="w-5 h-5" fill="#00b490" viewBox="0 0 24 24">
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.952 10.125 11.894v-8.437H7.078v-3.471h3.125V8.278c0-3.099 1.894-4.814 4.687-4.814 1.334 0 2.688.239 2.688.239v2.953h-1.514c-1.491 0-1.956.895-1.956 1.813v2.337h3.203l-.504 3.471h-2.699v8.437C19.612 23.026 24 18.062 24 12.073z"/>
              </svg>
              Facebook
            </Link>
            <Link href="mailto:info@kaprastore.com" className="hover:text-white transition-colors duration-200 flex items-center gap-2 text-[1.3rem] md:text-[1.4rem]">
              <svg className="w-5 h-5" fill="#00b490" viewBox="0 0 24 24">
                <path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/>
              </svg>
              info@kaprastore.com
            </Link>
          </div>

          {/* Newsletter */}
          <div className="flex flex-col gap-4 text-center md:text-left">
            <h4 className="font-heading text-white text-[1.8rem] font-semibold mb-2">NEWSLETTER</h4>
            <p className="text-[1.4rem] leading-relaxed">Subscribe to receive updates, access to exclusive deals, and more.</p>
            <form className="mt-4 flex flex-col gap-3" onSubmit={(e) => e.preventDefault()}>
              <input
                type="email"
                placeholder="Enter your email address"
                className="bg-transparent border border-[#333] text-white px-4 py-3 focus:outline-none focus:border-brand transition-colors duration-200 w-full"
              />
              <button type="submit" className="btn w-full !text-[1.2rem]">Subscribe</button>
            </form>
          </div>
        </div>

        <div className="text-center text-[1.2rem] pt-8">
          @ Copyrights reserved by ＫＡＰڑا
        </div>
      </div>
    </footer>
  );
}

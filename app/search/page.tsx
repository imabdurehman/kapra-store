"use client";

import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import { useState, useEffect } from "react";

export default function SearchPage() {
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(false);

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-black text-white pt-24">
        <div className="px-6 md:px-12 py-12">
          <div className="mb-12 border-b border-zinc-800 pb-8">
            <p className="text-xs tracking-[0.25em] uppercase text-white mb-2">Search</p>
            <h1 className="text-4xl md:text-6xl font-bold uppercase">
              Search Products
            </h1>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
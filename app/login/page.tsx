"use client";

import React, { useState } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Login:", { email, password });
  };

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-black text-white pt-12 md:pt-24 flex items-center md:items-start justify-center md:justify-start">
        <div className="w-full max-w-[600px] mx-auto px-6 py-12 md:py-20">
          <h1 className="font-heading text-white text-[2.5rem] md:text-[4rem] font-bold text-center md:text-left mb-8 md:mb-10">Login</h1>
          
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <input
                type="email"
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full font-sans bg-[#3a3a3a] border-2 border-zinc-700 text-white px-4 py-3 md:px-5 md:py-4 focus:outline-none focus:border-white placeholder-zinc-400 text-[1.4rem] md:text-[1.6rem] rounded-none"
                required
              />
            </div>
            
            <div>
              <input
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full font-sans bg-[#3a3a3a] border-2 border-zinc-700 text-white px-4 py-3 md:px-5 md:py-4 focus:outline-none focus:border-white placeholder-zinc-400 text-[1.4rem] md:text-[1.6rem] rounded-none"
                required
              />
            </div>

            <div className="flex flex-row gap-4">
              <button
                type="submit"
                className="font-heading bg-[#2FA084] text-black py-3 px-6 font-light hover:opacity-80 transition-opacity cursor-pointer w-[180px] rounded-none"
              >
                Login
              </button>
              <Link
                href="/create-account"
                className="font-heading bg-black text-[#2FA084] py-3 px-6 font-light hover:opacity-70 transition-opacity cursor-pointer text-center flex items-center justify-center w-[180px] rounded-none"
              >
                Create Account
              </Link>
            </div>
            
            <div className="text-right">
              <Link
                href="#"
                className="font-heading text-[#2FA084] text-[1.2rem] md:text-[1.4rem] hover:opacity-80 transition-opacity cursor-pointer"
              >
                Forgot your password?
              </Link>
            </div>
          </form>
        </div>
      </main>
      <Footer />
    </>
  );
}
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
      <main className="min-h-screen bg-black text-white pt-24 flex items-center">
        <div className="w-full max-w-[600px] mx-auto px-6 py-12 md:py-20">
          <h1 className="font-heading text-white text-[2.5rem] md:text-[4rem] font-bold text-left mb-8 md:mb-10">Login</h1>
          
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <input
                type="email"
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full font-sans bg-[#3a3a3a] border-2 border-zinc-700 text-white px-4 py-3 md:px-5 md:py-4 focus:outline-none focus:border-[#2FA084] placeholder-zinc-400 rounded-lg text-[1.4rem] md:text-[1.6rem]"
                required
              />
            </div>
            
            <div>
              <input
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full font-sans bg-[#3a3a3a] border-2 border-zinc-700 text-white px-4 py-3 md:px-5 md:py-4 focus:outline-none focus:border-[#2FA084] placeholder-zinc-400 rounded-lg text-[1.4rem] md:text-[1.6rem]"
                required
              />
            </div>

            <div className="flex flex-col md:flex-row md:items-center gap-4 md:gap-4">
              <button
                type="submit"
                className="font-heading bg-[#2FA084] text-black py-3 px-6 rounded-lg font-light hover:opacity-80 transition-opacity cursor-pointer w-full md:w-[180px]"
              >
                Login
              </button>
              <Link
                href="/create-account"
                className="font-heading bg-black text-[#2FA084] py-3 px-6 rounded-lg font-light hover:opacity-70 transition-opacity cursor-pointer text-center w-full md:w-[180px]"
              >
                Create Account
              </Link>
            </div>
            
            <Link
              href="#"
              className="font-heading text-[#2FA084] text-[1.2rem] md:text-[1.4rem] hover:opacity-80 transition-opacity cursor-pointer inline-block"
            >
              Forgot your password?
            </Link>
          </form>
        </div>
      </main>
      <Footer />
    </>
  );
}
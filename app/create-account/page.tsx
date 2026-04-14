"use client";

import React, { useState } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function CreateAccountPage() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Create Account:", formData);
  };

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-black text-white pt-24 flex items-center">
        <div className="w-full max-w-[600px] mx-auto px-6 py-12 md:py-20">
          <h1 className="font-heading text-white text-[2.5rem] md:text-[4rem] font-bold text-left mb-8 md:mb-10">Create Account</h1>
          
          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="flex flex-col md:flex-row gap-4">
              <input
                type="text"
                name="firstName"
                placeholder="First Name"
                value={formData.firstName}
                onChange={handleChange}
                className="flex-1 font-sans bg-[#3a3a3a] border-2 border-zinc-700 text-white px-4 py-3 md:px-5 md:py-4 focus:outline-none focus:border-[#2FA084] placeholder-zinc-400 rounded-lg text-[1.4rem] md:text-[1.6rem]"
                required
              />
              <input
                type="text"
                name="lastName"
                placeholder="Last Name"
                value={formData.lastName}
                onChange={handleChange}
                className="flex-1 font-sans bg-[#3a3a3a] border-2 border-zinc-700 text-white px-4 py-3 md:px-5 md:py-4 focus:outline-none focus:border-[#2FA084] placeholder-zinc-400 rounded-lg text-[1.4rem] md:text-[1.6rem]"
                required
              />
            </div>
            
            <div>
              <input
                type="email"
                name="email"
                placeholder="Email"
                value={formData.email}
                onChange={handleChange}
                className="w-full font-sans bg-[#3a3a3a] border-2 border-zinc-700 text-white px-4 py-3 md:px-5 md:py-4 focus:outline-none focus:border-[#2FA084] placeholder-zinc-400 rounded-lg text-[1.4rem] md:text-[1.6rem]"
                required
              />
            </div>
            
            <div>
              <input
                type="password"
                name="password"
                placeholder="Password"
                value={formData.password}
                onChange={handleChange}
                className="w-full font-sans bg-[#3a3a3a] border-2 border-zinc-700 text-white px-4 py-3 md:px-5 md:py-4 focus:outline-none focus:border-[#2FA084] placeholder-zinc-400 rounded-lg text-[1.4rem] md:text-[1.6rem]"
                minLength={6}
                required
              />
            </div>

            <div className="flex flex-col md:flex-row gap-4">
              <button
                type="submit"
                className="font-heading bg-[#2FA084] text-black py-3 px-6 rounded-lg font-light hover:opacity-80 transition-opacity cursor-pointer w-full md:w-[180px]"
              >
                Create
              </button>
              <Link
                href="/"
                className="font-heading bg-black text-[#2FA084] py-3 px-6 rounded-lg font-light hover:opacity-70 transition-opacity cursor-pointer text-center flex items-center justify-center w-full md:w-[180px]"
              >
                Return to Store
              </Link>
            </div>
          </form>
        </div>
      </main>
      <Footer />
    </>
  );
}
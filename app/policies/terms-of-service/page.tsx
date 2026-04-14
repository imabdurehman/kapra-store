import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function TermsOfServicePage() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-black text-white pt-24">
        <div className="px-6 md:px-12 py-20 max-w-[800px] mx-auto w-full">
          <p className="text-xs tracking-[0.25em] uppercase text-zinc-500 mb-3">Policies</p>
          <h1 className="text-4xl font-bold mb-8 text-white">Terms of Service</h1>
          <div className="text-zinc-400 leading-relaxed space-y-6">
            <p>By accessing kaprastore.com, you agree to be bound by these terms of service.</p>
            <h2 className="text-white text-xl font-bold mt-8">Intellectual Property</h2>
            <p>All content on this website is the intellectual property of Kapra Store. You may not reproduce, distribute, or modify any content without our written consent.</p>
            <h2 className="text-white text-xl font-bold mt-8">User Conduct</h2>
            <p>You agree not to use this website for any unlawful purpose or to attempt to gain unauthorized access to any part of the site.</p>
            <h2 className="text-white text-xl font-bold mt-8">Limitation of Liability</h2>
            <p>Kapra Store will not be liable for any damages arising from the use or inability to use this website.</p>
            <h2 className="text-white text-xl font-bold mt-8">Changes to Terms</h2>
            <p>We reserve the right to modify these terms at any time. Your continued use of the website constitutes acceptance of these terms.</p>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
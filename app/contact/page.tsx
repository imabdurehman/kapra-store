import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function ContactPage() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-black text-white pt-12 md:pt-24 flex items-center md:items-start justify-center md:justify-start">
        <div className="px-6 md:px-12 py-20 max-w-lg mx-auto w-full">
          <h1 className="text-4xl font-bold mb-8 text-[#00b490]">Get in touch</h1>
          <p className="text-zinc-400 leading-relaxed mb-8">
            We are available to help through email and Instagram. Due to high volume of orders,
            please bear with us as we navigate through each query.
          </p>
          <div className="space-y-4 border-t border-zinc-800 pt-8">
            <div>
              <p className="text-xs tracking-widest uppercase text-zinc-500 mb-1">Email</p>
              <a href="mailto:info@kaprastore.com" className="text-white hover:text-zinc-300 transition-colors flex items-center gap-2">
                <svg className="w-5 h-5" fill="#00b490" viewBox="0 0 24 24">
                  <path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/>
                </svg>
                info@kaprastore.com
              </a>
            </div>
            <div>
              <p className="text-xs tracking-widest uppercase text-zinc-500 mb-1">Instagram</p>
              <a href="https://instagram.com/kaprastore" target="_blank" rel="noreferrer" className="text-white hover:text-zinc-300 transition-colors flex items-center gap-2">
                <svg className="w-5 h-5" fill="#00b490" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.069-4.85.069-3.204 0-3.584-.012-4.849-.069-3.225-.149-4.771-1.664-4.919-4.919-.058-1.265-.069-1.644-.069-4.849 0-3.204.012-3.584.069-4.849.149-3.226 1.664-4.771 4.919-4.919 1.266-.058 1.644-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                </svg>
                @kaprastore
              </a>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function ShippingPolicyPage() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-black text-white pt-24">
        <div className="px-6 md:px-12 py-20 max-w-[800px] mx-auto w-full">
          <p className="text-xs tracking-[0.25em] uppercase text-zinc-500 mb-3">Policies</p>
          <h1 className="text-4xl font-bold mb-8 text-white">Shipping Policy</h1>
          <div className="text-zinc-400 leading-relaxed space-y-6">
            <p>Free shipping is available on all orders above Rs.15,000. For orders below this amount, a shipping fee applies.</p>
            <h2 className="text-white text-xl font-bold mt-8">Delivery Times</h2>
            <p>Standard delivery takes 5-7 business days. Express delivery takes 2-3 business days.</p>
            <h2 className="text-white text-xl font-bold mt-8">Tracking</h2>
            <p>Once your order ships, you'll receive a tracking number via email to monitor your delivery.</p>
            <h2 className="text-white text-xl font-bold mt-8">International Shipping</h2>
            <p>Currently, we only ship within Pakistan. Contact us for international shipping inquiries.</p>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
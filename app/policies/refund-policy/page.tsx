import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function RefundPolicyPage() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-black text-white pt-24">
        <div className="px-6 md:px-12 py-20 max-w-[800px] mx-auto w-full">
          <p className="text-xs tracking-[0.25em] uppercase text-zinc-500 mb-3">Policies</p>
          <h1 className="text-4xl font-bold mb-8 text-white">Refund & Exchange Policy</h1>
          <div className="text-zinc-400 leading-relaxed space-y-6">
            <p>We want you to love your Kapra Store purchase. If you're not completely satisfied, we offer returns and exchanges within 7 days of delivery.</p>
            <h2 className="text-white text-xl font-bold mt-8">Eligibility</h2>
            <p>Items must be unused, unwashed, and in original packaging with all tags attached. We reserve the right to refuse returns that do not meet these criteria.</p>
            <h2 className="text-white text-xl font-bold mt-8">Process</h2>
            <p>To initiate a return or exchange, please contact us at info@kaprastore.com with your order number and reason for return.</p>
            <h2 className="text-white text-xl font-bold mt-8">Refunds</h2>
            <p>Once your return is received and inspected, we'll notify you via email. Refunds will be processed to your original payment method.</p>
            <h2 className="text-white text-xl font-bold mt-8">Shipping Costs</h2>
            <p>Shipping costs for returns are the responsibility of the customer unless the item is defective.</p>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
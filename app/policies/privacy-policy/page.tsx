import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function PrivacyPolicyPage() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-black text-white pt-24">
        <div className="px-6 md:px-12 py-20 max-w-[800px] mx-auto w-full">
          <p className="text-xs tracking-[0.25em] uppercase text-zinc-500 mb-3">Policies</p>
          <h1 className="text-4xl font-bold mb-8 text-white">Privacy Policy</h1>
          <div className="text-zinc-400 leading-relaxed space-y-6">
            <p>At Kapra Store, we value your privacy. This Privacy Policy describes how your personal information is collected, used, and shared when you visit or make a purchase from kaprastore.com.</p>
            <h2 className="text-white text-xl font-bold mt-8">Information We Collect</h2>
            <p>When you visit the Site, we automatically collect certain information about your device, including information about your web browser, IP address, time zone, and some of the cookies that are installed on your device.</p>
            <h2 className="text-white text-xl font-bold mt-8">How We Use Your Information</h2>
            <p>We use the information we collect to screen for potential risk and fraud, and to provide you with information or advertising relating to our products or services.</p>
            <h2 className="text-white text-xl font-bold mt-8">Sharing Your Information</h2>
            <p>We share your Personal Information with third parties to help us use your Personal Information as described above.</p>
            <h2 className="text-white text-xl font-bold mt-8">Contact Us</h2>
            <p>For more information about our privacy practices, if you have questions, or if you would like to make a complaint, please contact us by email at info@kaprastore.com.</p>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
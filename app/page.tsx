import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import RichText from "../components/RichText";
import Collection from "../components/Collection";
import OurStory from "../components/OurStory";
import FeaturedProduct from "../components/FeaturedProduct";
import Footer from "../components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="w-full">
        <Hero />
        <RichText />
        <Collection />
        <OurStory />
        <FeaturedProduct />
      </main>
      <Footer />
    </>
  );
}

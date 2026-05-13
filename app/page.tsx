import Hero from "@/components/Hero";
import Features from "@/components/Features";
import Gallery from "@/components/Gallery";
import BookingSection from "@/components/BookingSection";
import Reviews from "@/components/Reviews";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main style={{ background: "var(--bg)" }}>
      <Hero />
      <Features />
      <Gallery />
      <BookingSection />
      <Reviews />
      <Footer />
    </main>
  );
}

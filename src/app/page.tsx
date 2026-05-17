import Hero from "@/components/portfolio/Hero";
import Services from "@/components/portfolio/Services";
import Features from "@/components/portfolio/Features";
import Testimonials from "@/components/portfolio/Testimonials";
import Footer from "@/components/portfolio/Footer";

export default function Home() {
  return (
    <main className="bg-slate-950 min-h-screen text-white">
      <Hero />
      <Services />
      <Features />
      <Testimonials />
      <Footer />
    </main>
  );
}

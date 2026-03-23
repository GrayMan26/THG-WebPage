import About from "@/components/About";
import Contact from "@/components/Contact";
import Fleet from "@/components/Fleet";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import Navbar from "@/components/Navbar";
import Services from "@/components/Services";
import Testimonials from "@/components/Testimonials";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Services />
        <Fleet />
        <About />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

import Navigation from "@/components/Navigation";
import CustomCursor from "@/components/CustomCursor";
import Hero from "@/components/Hero";
import ProductGrid from "@/components/ProductGrid";
import SocialFeed from "@/components/SocialFeed";
import Recipes from "@/components/Recipes";
import About from "@/components/About";
import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <CustomCursor />
      <Navigation />
      <main>
        <Hero />
        <ProductGrid />
        <SocialFeed />
        <Recipes />
        <About />
        <CTASection />
      </main>
      <Footer />
    </>
  );
}

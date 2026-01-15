import Hero from "@/components/Hero";
import PostHero from "@/components/PostHero";
import Features from "@/components/Features";
import Ingredients from "@/components/Ingredients";
import Reviews from "@/components/Reviews";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="bg-[#121212] w-full">
      <Hero />
      <PostHero />
      <Features />
      <Ingredients />
      <Reviews />
      <Footer />
    </main>
  );
}

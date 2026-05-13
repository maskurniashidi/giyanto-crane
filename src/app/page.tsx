import Hero from "@/components/Hero";
import QuickStats from "@/components/QuickStats";
import Clients from "@/components/Clients"; // Import Baru
import Services from "@/components/Services";
import Portfolio from "@/components/Portfolio";
import WhyUs from "@/components/WhyUs";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main>
      <Hero />
      <QuickStats />
      <Clients />
      <Services />
      <Portfolio />
      <WhyUs />
      <Footer />
    </main>
  );
}

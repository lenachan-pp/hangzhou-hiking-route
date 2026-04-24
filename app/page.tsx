import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import RouteMap from "@/components/RouteMap";
import RouteTimeline from "@/components/RouteTimeline";
import SpotCards from "@/components/SpotCards";
import TransportTips from "@/components/TransportTips";
import TravelInfo from "@/components/TravelInfo";

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden">
      <Hero />
      <RouteMap />
      <RouteTimeline />
      <SpotCards />
      <TravelInfo />
      <TransportTips />
      <Footer />
    </main>
  );
}

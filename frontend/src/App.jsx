import { useState } from "react";
import TopBar from "./components/TopBar";
import Navbar from "./components/Navbar";
import HeroBanner from "./components/HeroBanner";
import QuickLinks from "./components/QuickLinks";
import ProductsSection from "./components/ProductsSection";
import ServicesSection from "./components/ServicesSection";
import DigitalBanking from "./components/DigitalBanking";
import ChairmanMessage from "./components/ChairmanMessage";
import MobileApp from "./components/MobileApp";
import NewsSection from "./components/NewsSection";
import StatsSection from "./components/StatsSection";
import Footer from "./components/Footer";
import NoticeModal from "./components/NoticeModal";

export default function App() {
  const [modalOpen, setModalOpen] = useState(true);

  return (
    <div className="min-h-screen bg-white font-sans">
      <NoticeModal open={modalOpen} onClose={() => setModalOpen(false)} />
      <TopBar />
      <Navbar />
      <HeroBanner />
      <QuickLinks />
      <ProductsSection />
      <ServicesSection />
      <DigitalBanking />
      <ChairmanMessage />
      <MobileApp />
      <NewsSection />
      <StatsSection />
      <Footer />
    </div>
  );
}
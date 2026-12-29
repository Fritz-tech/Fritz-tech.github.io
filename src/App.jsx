import { useState } from "react";
import { AnimatePresence } from "framer-motion";
import { SITE } from "./data/content";
import { useHashRoute } from "./hooks/useHashRoute";
import Loader from "./components/Loader";
import Nav from "./components/Nav";
import Hero from "./components/Hero";
import WorksArc from "./components/WorksArc";
import CategoryPanel from "./components/CategoryPanel";
import About from "./components/About";
import Timeline from "./components/Timeline";
import Reviews from "./components/Reviews";
import Booking from "./components/Booking";
import Footer from "./components/Footer";
import FloatingWhatsApp from "./components/FloatingWhatsApp";

// Main portfolio page assembling all sections and the Works overlay panel
export default function App() {
  const { activeCategoryId, openCategory, closeCategory } = useHashRoute();
  const [modalOpen, setModalOpen] = useState(false);

  const activeCategory = SITE.categories.find((c) => c.id === activeCategoryId) || null;

  return (
    <>
      <Loader />
      <Nav />
      <main>
        <Hero />
        <WorksArc onSelectCategory={openCategory} />
        <About />
        <Timeline />
        {SITE.reviews.length > 0 && <Reviews />}
        <Booking />
      </main>
      <Footer />

      <FloatingWhatsApp hidden={Boolean(activeCategory || modalOpen)} />

      <AnimatePresence>
        {activeCategory && (
          <CategoryPanel
            category={activeCategory}
            onClose={closeCategory}
            onOverlayChange={setModalOpen}
          />
        )}
      </AnimatePresence>
    </>
  );
}

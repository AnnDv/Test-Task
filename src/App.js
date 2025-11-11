import "./App.css";
import { NavBar } from "./components/nav-bar";
import { HeroSection } from "./components/hero-section";
import { WeServeSection } from "./components/we-serve-section";
import { FleetSection } from "./components/fleet-section";
import { Footer } from "./components/footer";
import { ScrollToTopButton } from "./components/top-scroll-btn";
import { ServicesSection } from "./components/services-section";

function App() {
  return (
    <>
      <NavBar />
      <HeroSection />
      <WeServeSection />
      <FleetSection/>
      <ServicesSection/>
      <Footer/>
      <ScrollToTopButton/>
    </>
  );
}

export default App;

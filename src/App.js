import "./App.css";
import { NavBar } from "./components/nav-bar";
import { HeroSection } from "./components/hero-section";
import { WeServeSection } from "./components/we-serve-section";
import { FleetSection } from "./components/flee-section";

function App() {
  return (
    <>
      <NavBar />
      <HeroSection />
      <WeServeSection />
      <FleetSection/>
    </>
  );
}

export default App;

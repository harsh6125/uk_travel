import Navbar from "../components/Navbar";
import HeroSection from "../components/HeroSection";
import FeaturedTours from "../components/FeaturedTours";
import Footer from "../components/Footer";
import Destinations from "../components/Destinations";

function Home() {
  return (
    <div>
      <Navbar />

      <HeroSection />

      <FeaturedTours />

      <Destinations />

      <Footer />
    </div>
  );
}

export default Home;

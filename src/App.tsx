import FeatureSection from "./components/Feature";
import Footer from "./components/Footer";
import HeroSection from "./components/Hero";
import Navbar from "./components/Navbar";
import Pricing from "./components/Pricing";
import Testimonials from "./components/Testimonial";
import Workflow from "./components/Workflow";

function App() {
  
  return (
    <>
      <Navbar />
      <div className="max-w-7xl mx-auto pt-20 px-10 ">
        <HeroSection/>
        <FeatureSection/>
        <Workflow/>
        <Pricing/>
        <Testimonials/>
        <Footer/>
      </div>
      
    </>
  )
}

export default App

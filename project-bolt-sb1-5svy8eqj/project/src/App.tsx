import { useScrollReveal } from './hooks/useScrollReveal';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import TrustSection from './components/TrustSection';
import ServicesSection from './components/ServicesSection';
import HowItWorks from './components/HowItWorks';
import SampleWork from './components/SampleWork';
import Testimonials from './components/Testimonials';
import FinalCTA from './components/FinalCTA';
import Contact from './components/Contact';
import Footer from './components/Footer';
import FloatingWhatsApp from './components/FloatingWhatsApp';

function App() {
  useScrollReveal();

  return (
    <div className="min-h-screen" style={{ background: '#04040e' }}>
      <Navbar />
      <Hero />
      <TrustSection />
      <ServicesSection />
      <HowItWorks />
      <SampleWork />
      <Testimonials />
      <FinalCTA />
      <Contact />
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}

export default App;

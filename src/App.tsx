import Navbar from './components/Navbar';
import Hero from './components/Hero';
import PainSection from './components/PainSection';
import Services from './components/Services';
import About from './components/About';
import Testimonials from './components/Testimonials';
import Footer from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton';

function App() {
  return (
    <div className="min-h-screen bg-beauty-50">
      <Navbar />
      <main>
        <Hero />
        <PainSection />
        <Services />
        <About />
        <Testimonials />
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
}

export default App;
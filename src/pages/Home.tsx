import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { gsap } from 'gsap'; 
import Header from '../components/layout/Header';
import Hero from '../components/sections/Hero';
import About from '../components/sections/About';
import FeaturedWorks from '../components/sections/FeaturedWorks';
import CloudProjects from '../components/sections/CloudProjects';
import CertificationsSection from '../components/sections/CertificationsSection';
// import ContactSection from '../components/sections/ContactSection';
import { useSectionScroll } from '../components/data/useSectionScroll';
import '../styles/Home.css';

gsap.registerPlugin(ScrollTrigger);

function Home() {
  useSectionScroll('.home', '.home');
  return (
    <main className="home">
      <Header />
      <div className="hero-stage">
        <div className="hero-pin">
          <Hero />
        </div>

        <About/>
        <FeaturedWorks />
        <CloudProjects />
        <CertificationsSection />
        {/* <ContactSection /> */}
      </div>
    </main>
  );
}

export default Home;
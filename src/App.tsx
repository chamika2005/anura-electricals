import { MotionConfig } from 'framer-motion';
import { BrandIntro } from './components/BrandIntro';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ExperienceSection } from './components/ExperienceSection';
import { AboutSection } from './components/AboutSection';
import { ServicesSection } from './components/ServicesSection';
import { ProjectsSection } from './components/ProjectsSection';
import { WhyChooseSection } from './components/WhyChooseSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <BrandIntro />
      <div className="min-h-screen bg-[#F7F6F3] text-[#25272B]">
        <Navbar />
        <main>
          <HeroSection />
          <ExperienceSection />
          <AboutSection />
          <ServicesSection />
          <ProjectsSection />
          <WhyChooseSection />
          <ContactSection />
        </main>
        <Footer />
      </div>
    </MotionConfig>
  );
}

export default App;

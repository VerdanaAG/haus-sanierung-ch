import Hero from '../components/Hero';
import SanierungsbereicheGrid from '../components/SanierungsbereicheGrid';
import ProjectShowcase from '../components/ProjectShowcase';
import WarumVerdana from '../components/WarumVerdana';
import Prozess from '../components/Prozess';
import Testimonials from '../components/Testimonials';
import CTASection from '../components/CTASection';

export default function Home() {
  return (
    <div className="min-h-screen">
      <Hero />
      <SanierungsbereicheGrid />
      <ProjectShowcase />
      <WarumVerdana />
      <Prozess />
      <Testimonials />
      <CTASection />
    </div>
  );
}


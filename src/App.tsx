import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ServicesSection } from './components/ServicesSection';
import { RequirementsWizard } from './components/RequirementsWizard';
import { WorkflowSection } from './components/WorkflowSection';
import { PolygonSection } from './components/PolygonSection';
import { FaqSimbologiSection } from './components/FaqSimbologiSection';
import { ContactFooterSection } from './components/ContactFooterSection';

export default function App() {
  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0F172A]">
      <a
        href="#konten-utama"
        className="no-print fixed left-4 top-4 z-50 -translate-y-24 rounded-xl bg-[#0B3563] px-4 py-2.5 text-sm font-bold text-white shadow-lg transition-transform duration-150 focus:translate-y-0"
      >
        Langsung ke konten utama
      </a>

      <Navbar />

      <main id="konten-utama">
        <HeroSection />
        <ServicesSection />
        <RequirementsWizard />
        <WorkflowSection />
        <PolygonSection />
        <FaqSimbologiSection />
        <ContactFooterSection />
      </main>
    </div>
  );
}

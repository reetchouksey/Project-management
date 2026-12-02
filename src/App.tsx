import React, { useEffect, useState } from 'react';
import { Navbar } from './components/sections/Navbar';
import { Hero } from './components/sections/Hero';
import { TrustStrip } from './components/sections/TrustStrip';
import { ProjectPlanning } from './components/sections/ProjectPlanning';
import { EngineeringGovernance } from './components/sections/EngineeringGovernance';
import { LifecycleManagement } from './components/sections/LifecycleManagement';
import { PlatformModules } from './components/sections/PlatformModules';
import { DashboardShowcase } from './components/sections/DashboardShowcase';
import { RolesSection } from './components/sections/RolesSection';
import { HowItWorks } from './components/sections/HowItWorks';
import { StatsBand } from './components/sections/StatsBand';
import { FaqSection } from './components/sections/FaqSection';
import { FinalCta } from './components/sections/FinalCta';
import { Footer } from './components/sections/Footer';

export function App() {
  const [view, setView] = useState<string | null>(null);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const v = params.get('view');
    if (v) {
      setView(v);
    }
  }, []);

  if (view === 'planning') {
    return (
      <div className="min-h-screen bg-surface-page p-4">
        <ProjectPlanning />
      </div>
    );
  }

  if (view === 'governance') {
    return (
      <div className="min-h-screen bg-[#091536] text-white p-4">
        <EngineeringGovernance />
      </div>
    );
  }

  if (view === 'lifecycle') {
    return (
      <div className="min-h-screen bg-surface-page p-4">
        <LifecycleManagement />
      </div>
    );
  }

  if (view === 'platform') {
    return (
      <div className="min-h-screen bg-surface-page p-4">
        <PlatformModules />
      </div>
    );
  }

  if (view === 'roles') {
    return (
      <div className="min-h-screen bg-surface-page p-4">
        <RolesSection />
      </div>
    );
  }

  if (view === 'faq') {
    return (
      <div className="min-h-screen bg-surface-page p-4">
        <FaqSection />
      </div>
    );
  }

  return (
    <div className="min-h-screen w-full flex flex-col bg-surface-page text-surface-ink">
      {/* 1. Navbar: Transparent over hero, sticky blur on scroll */}
      <Navbar />

      {/* 2. Hero: Dark navy gradient, full-screen first fold with dashboard mockup */}
      <Hero />

      {/* 3. Trust strip: Platform capability chips */}
      <TrustStrip />

      {/* 4. Project Planning: Multi-level WBS, Dynamic Gantt, Critical Path */}
      <ProjectPlanning />

      {/* 5. Engineering Governance: Dark contrast section with Stage-Gate flow and Audit Log */}
      <EngineeringGovernance />

      {/* 6. Lifecycle Management: BOM tree and ERPNext synchronization */}
      <LifecycleManagement />

      {/* 7. Platform Modules: Bento grid of sidebar modules */}
      <PlatformModules />

      {/* 8. Dashboard Showcase: Interactive tabs switching views */}
      <DashboardShowcase />

      {/* 9. Roles: Discipline tabs with tailored benefits */}
      <RolesSection />

      {/* 10. How It Works: 4-stage delivery framework */}
      <HowItWorks />

      {/* 11. Honest Stats: Qualitative capability highlights */}
      <StatsBand />

      {/* 12. Technical FAQ: Accordion */}
      <FaqSection />

      {/* 13. Final CTA: Gradient banner */}
      <FinalCta />

      {/* 14. Footer: Comprehensive links and branding */}
      <Footer />
    </div>
  );
}

export default App;

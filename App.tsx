import { useState } from 'react';
import { useLenis } from './hooks/useLenis';
import { CustomCursor } from './components/layout/CustomCursor';
import { Navigation } from './components/layout/Navigation';
import { HeroSection } from './components/sections/HeroSection';
import { AboutSection } from './components/sections/AboutSection';
import { SelectedWork } from './components/sections/SelectedWork';
import { MotionGallery } from './components/sections/MotionGallery';
import { ExperienceSection } from './components/sections/ExperienceSection';
import { AchievementsSection } from './components/sections/AchievementsSection';
import { SkillsMatrix } from './components/sections/SkillsMatrix';
import { ContactSection } from './components/sections/ContactSection';
import { ProjectModal } from './components/ui/ProjectModal';
import { ResumeModal } from './components/ui/ResumeModal';
import type { Project, MotionArtwork } from './data/portfolioData';

export function App() {
  useLenis();

  const [inspectItem, setInspectItem] = useState<Project | MotionArtwork | null>(null);
  const [resumeOpen, setResumeOpen] = useState(false);

  return (
    <div className="relative min-h-screen bg-[#0C0D0E] text-[#F4F4F6] selection:bg-[#FF4B26] selection:text-white">
      {/* Dynamic Cursor */}
      <CustomCursor />

      {/* Global Navigation */}
      <Navigation />

      {/* Main Structural Flow */}
      <main className="relative z-10">
        <HeroSection onDownloadResume={() => setResumeOpen(true)} />
        <AboutSection />
        <SelectedWork onSelectProject={(p) => setInspectItem(p)} />
        <MotionGallery onInspectArtwork={(a) => setInspectItem(a)} />
        <ExperienceSection />
        <AchievementsSection />
        <SkillsMatrix />
        <ContactSection onDownloadResume={() => setResumeOpen(true)} />
      </main>

      {/* Interactive Modals */}
      <ProjectModal
        item={inspectItem}
        onClose={() => setInspectItem(null)}
      />

      <ResumeModal
        isOpen={resumeOpen}
        onClose={() => setResumeOpen(false)}
      />
    </div>
  );
}

export default App;

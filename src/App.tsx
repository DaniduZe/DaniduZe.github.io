import { useCallback, useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ProjectsSection } from './components/ProjectsSection';
import { CapabilitiesBento } from './components/CapabilitiesBento';
import { JourneyTimeline } from './components/JourneyTimeline';
import { FaqSection } from './components/FaqSection';
import { ContactSection } from './components/ContactSection';
import { CaseStudyDrawer } from './components/CaseStudyDrawer';
import { ProjectPage } from './components/ProjectPage';
import { getProjectById, getProjectPath, type ProjectItem } from './data/projects';

function getProjectIdFromPathname(pathname: string): string | null {
  const match = pathname.match(/^\/projects\/([^/]+)\/?$/);
  return match ? match[1] : null;
}

export default function App({ initialPathname = '/' }: { initialPathname?: string }) {
  const routeProjectId = getProjectIdFromPathname(initialPathname);
  const routeProject = routeProjectId ? getProjectById(routeProjectId) : undefined;

  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const openProjectDrawer = useCallback((project: ProjectItem) => {
    setSelectedProject(project);
    if (typeof window !== 'undefined') {
      const targetUrl = getProjectPath(project.id);
      if (window.location.pathname !== targetUrl) {
        window.history.pushState({ drawerProjectId: project.id }, '', targetUrl);
      }
    }
  }, []);

  const closeProjectDrawer = useCallback(() => {
    setSelectedProject(null);
    if (typeof window !== 'undefined' && window.location.pathname !== '/') {
      window.history.pushState({}, '', '/');
    }
  }, []);

  useEffect(() => {
    if (routeProject) return;

    const onPopState = () => {
      const slug = getProjectIdFromPathname(window.location.pathname);
      setSelectedProject(slug ? (getProjectById(slug) ?? null) : null);
    };

    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, [routeProject]);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[#0A0A0A] text-[#EDEDED]">
        {/* Subtle 1px Architectural Guide Rails on Desktop (matches Figma 1440px x=80 / x=1360) */}
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-0 mx-auto hidden max-w-[1440px] lg:block"
        >
          <div className="absolute inset-y-0 left-20 w-px bg-[#161618]" />
          <div className="absolute inset-y-0 right-20 w-px bg-[#161618]" />
        </div>

        <div className="relative z-10">
          {routeProject ? (
            <ProjectPage project={routeProject} />
          ) : (
            <>
              <Navbar isHome />
              <main>
                <Hero />
                <ProjectsSection onSelectProject={openProjectDrawer} />
                <CapabilitiesBento />
                <JourneyTimeline />
                <FaqSection />
                <ContactSection />
              </main>
            </>
          )}
        </div>

        {!routeProject && (
          <CaseStudyDrawer project={selectedProject} onClose={closeProjectDrawer} />
        )}
      </div>
    </MotionConfig>
  );
}

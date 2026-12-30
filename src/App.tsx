import { useCallback, useEffect, useRef, useState } from 'react';
import { CursorSpotlight } from './components/CursorSpotlight';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { BentoAbout } from './components/BentoAbout';
import { ProjectsShowcase } from './components/ProjectsShowcase';
import { ProjectDrawer } from './components/ProjectDrawer';
import { ExperienceTimeline } from './components/ExperienceTimeline';
import { ContactFooter } from './components/ContactFooter';
import { CommandPalette } from './components/CommandPalette';
import { Toast, type ToastMessage } from './components/Toast';
import { PROFILE } from './data/profile';
import type { Project } from './data/projects';

export default function App() {
  const [commandOpen, setCommandOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [toast, setToast] = useState<ToastMessage | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  const showToast = useCallback((text: string, tone: 'success' | 'error' = 'success') => {
    if (toastTimerRef.current) {
      window.clearTimeout(toastTimerRef.current);
    }
    setToast({ id: Date.now(), text, tone });
    toastTimerRef.current = window.setTimeout(() => setToast(null), 2600);
  }, []);

  const handleCopyEmail = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      showToast('Copied to clipboard!', 'success');
    } catch {
      // Fallback for non-HTTPS or restricted clipboard contexts
      try {
        const el = document.createElement('textarea');
        el.value = PROFILE.email;
        el.style.position = 'fixed';
        el.style.opacity = '0';
        document.body.appendChild(el);
        el.select();
        document.execCommand('copy');
        el.remove();
        showToast('Copied to clipboard!', 'success');
      } catch {
        showToast(PROFILE.email, 'error');
      }
    }
  }, [showToast]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCommandOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    };
  }, []);

  return (
    <div className="relative min-h-screen bg-[#09090b] text-[#f4f4f5]">
      <div className="film-grain" aria-hidden="true" />
      <CursorSpotlight />

      <Navbar onOpenCommand={() => setCommandOpen(true)} />

      <main className="relative z-20">
        <Hero onOpenCommand={() => setCommandOpen(true)} />
        <BentoAbout />
        <ProjectsShowcase onSelectProject={setSelectedProject} />
        <ExperienceTimeline />
      </main>

      <div className="relative z-20">
        <ContactFooter onCopyEmail={handleCopyEmail} onNotify={showToast} />
      </div>

      <ProjectDrawer
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onNavigate={setSelectedProject}
      />

      <CommandPalette
        open={commandOpen}
        onClose={() => setCommandOpen(false)}
        onCopyEmail={handleCopyEmail}
        onSelectProject={setSelectedProject}
      />

      <Toast toast={toast} />
    </div>
  );
}

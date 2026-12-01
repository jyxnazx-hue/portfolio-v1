import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { PROJECTS, ProjectItem } from '../projects';

export function SplitIndexView() {
  const [activeProject, setActiveProject] = useState<ProjectItem>(PROJECTS[0]);
  const [expandedMobileId, setExpandedMobileId] = useState<string | null>(PROJECTS[0].id);

  return (
    <main className="min-h-screen w-full bg-paper text-ink text-[15px]">
      <div className="grid min-h-screen grid-cols-1 lg:grid-cols-2">
        {/* LEFT PANE: Identity + 6-item Index */}
        <section className="flex min-h-screen flex-col justify-between p-6 sm:p-10 lg:border-r lg:border-line lg:p-12">
          {/* Top Bar */}
          <header className="grid grid-cols-2 gap-6">
            <div>
              <a href="/" className="font-medium tracking-tight hover:opacity-70 transition-opacity">
                jyothsna.xyz
              </a>
            </div>
            <div>
              <button
                type="button"
                className="text-muted hover:text-ink transition-colors cursor-pointer"
              >
                trinkets
              </button>
            </div>
          </header>

          {/* Middle Split: Bio + Project List */}
          <div className="my-16 grid grid-cols-1 gap-10 sm:grid-cols-2 sm:gap-6">
            {/* Bio Column */}
            <div className="space-y-3 pr-4">
              <p className="font-medium">Jyothsna</p>
              <h1 className="text-[18px] font-normal leading-[1.4] tracking-[-0.015em]">
                Product Designer who likes to work on frontier AI Systems and work at the interaction of design and AI
              </h1>
              <div className="pt-1">
                <a
                  href="#about"
                  className="inline-flex items-center gap-1 text-muted hover:text-ink transition-colors"
                >
                  more about me <span aria-hidden="true">→</span>
                </a>
              </div>
            </div>

            {/* Project Index Column */}
            <nav aria-label="Projects" className="flex flex-col items-start space-y-2">
              {PROJECTS.map((project) => {
                const isActive = activeProject.id === project.id;
                const isMobileOpen = expandedMobileId === project.id;

                return (
                  <div key={project.id} className="w-full">
                    <button
                      type="button"
                      onMouseEnter={() => setActiveProject(project)}
                      onFocus={() => setActiveProject(project)}
                      onClick={() => {
                        setActiveProject(project);
                        setExpandedMobileId(isMobileOpen ? null : project.id);
                      }}
                      className={`text-left transition-colors cursor-pointer ${
                        isActive
                          ? 'text-ink font-medium'
                          : 'text-muted hover:text-ink'
                      }`}
                    >
                      {project.label}
                    </button>

                    {/* Mobile-only inline preview accordion */}
                    <div className="lg:hidden">
                      <AnimatePresence initial={false}>
                        {isMobileOpen && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.22, ease: 'easeOut' }}
                            className="overflow-hidden"
                          >
                            <div className="my-3 rounded-sm border border-line bg-stage p-4">
                              <div className="aspect-16/10 w-full bg-line/60 mb-3" />
                              <p className="font-medium">{project.title}</p>
                              <p className="mt-1 text-muted">{project.details}</p>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  </div>
                );
              })}
            </nav>
          </div>

          {/* Bottom Bar */}
          <footer className="grid grid-cols-2 gap-6 text-muted">
            <div className="flex flex-wrap gap-4">
              <a href="https://github.com/jyxnazx-hue" target="_blank" rel="noreferrer" className="hover:text-ink transition-colors">
                github
              </a>
              <a href="mailto:hi@jyothsna.xyz" className="hover:text-ink transition-colors">
                email
              </a>
            </div>
            <div>
              <span>updated nov 2026</span>
            </div>
          </footer>
        </section>

        {/* RIGHT PANE: Desktop Live Stage */}
        <section className="hidden lg:flex min-h-screen flex-col items-center justify-center p-12">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeProject.id}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.18, ease: 'easeOut' }}
              className="w-full max-w-135 text-center"
            >
              {/* Preview Frame */}
              <div className="aspect-16/10 w-full border border-line bg-stage transition-colors" />

              {/* Caption */}
              <div className="mt-5 space-y-1">
                <p className="font-medium text-ink">{activeProject.title}</p>
                <p className="text-muted">{activeProject.details}</p>
              </div>
            </motion.div>
          </AnimatePresence>
        </section>
      </div>
    </main>
  );
}

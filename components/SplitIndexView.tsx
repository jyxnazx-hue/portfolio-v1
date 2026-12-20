import React, { useEffect, useMemo, useRef, useState } from "react";
import { PROJECTS, ProjectItem } from "../projects";

export function SplitIndexView() {
  const [activeId, setActiveId] = useState<string>(PROJECTS[0].id);
  const [openedProjectId, setOpenedProjectId] = useState<string | null>(null);
  const [copiedEmail, setCopiedEmail] = useState<boolean>(false);

  const hoverTimerRef = useRef<number | null>(null);

  const activeIndex = useMemo(() => {
    const idx = PROJECTS.findIndex((p) => p.id === activeId);
    return idx === -1 ? 0 : idx;
  }, [activeId]);

  const activeProject = PROJECTS[activeIndex];

  // Two project covers stacked vertically on the right
  const verticalPair = useMemo(() => {
    const nextProject = PROJECTS[(activeIndex + 1) % PROJECTS.length];
    return [activeProject, nextProject];
  }, [activeIndex, activeProject]);

  const openedProject: ProjectItem | null = openedProjectId
    ? PROJECTS.find((p) => p.id === openedProjectId) || null
    : null;

  const scheduleSelect = (id: string) => {
    if (hoverTimerRef.current) {
      window.clearTimeout(hoverTimerRef.current);
    }
    hoverTimerRef.current = window.setTimeout(() => {
      setActiveId(id);
      if (openedProjectId) {
        setOpenedProjectId(id);
      }
    }, 80);
  };

  useEffect(() => {
    return () => {
      if (hoverTimerRef.current) window.clearTimeout(hoverTimerRef.current);
    };
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowDown" || e.key === "ArrowUp") {
        e.preventDefault();
        const nextIdx =
          e.key === "ArrowDown"
            ? (activeIndex + 1) % PROJECTS.length
            : (activeIndex - 1 + PROJECTS.length) % PROJECTS.length;
        const nextId = PROJECTS[nextIdx].id;
        setActiveId(nextId);
        if (openedProjectId) setOpenedProjectId(nextId);
      } else if (e.key === "Escape" && openedProjectId) {
        setOpenedProjectId(null);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeIndex, openedProjectId]);

  const handleCopyEmail = () => {
    navigator.clipboard?.writeText("hello@jyothsna.xyz");
    setCopiedEmail(true);
    window.setTimeout(() => setCopiedEmail(false), 1800);
  };

  return (
    <div className="min-h-screen w-full bg-[#FAF9F6] text-[#1C1917] font-serif antialiased flex flex-col lg:flex-row">
      {/* LEFT PANE: Initial Split Identity + Index (No Divider) */}
      <aside className="w-full lg:w-[44%] lg:min-h-screen flex flex-col justify-between px-7 py-9 md:px-12 md:py-11 shrink-0">
        <div className="h-2" />

        {/* Middle: Bio Left + Project List Right */}
        <div className="my-12 lg:my-0 grid grid-cols-1 sm:grid-cols-12 gap-10 sm:gap-12 items-start">
          <div className="sm:col-span-7 space-y-2">
            <h1 className="text-[18px] font-medium tracking-tight text-[#1C1917]">
              jyothsna
            </h1>
            <p className="text-[13px] font-sans text-[#78716C]">
              product designer
            </p>
            <p className="pt-1 text-[15px] leading-[1.65] text-[#44403C]">
              designing and building Human-AI interaction systems and
              interactive software.
            </p>
            <p className="pt-1 text-[12.5px] font-sans text-[#78716C]">
              open to full-time roles & contract
            </p>
          </div>

          <nav
            aria-label="Selected works"
            onMouseLeave={() => {
              if (hoverTimerRef.current) window.clearTimeout(hoverTimerRef.current);
            }}
            className="sm:col-span-5 flex flex-col items-start sm:items-end space-y-2"
          >
            {PROJECTS.map((project) => {
              const isActive = project.id === activeId;
              return (
                <button
                  key={project.id}
                  type="button"
                  onMouseEnter={() => scheduleSelect(project.id)}
                  onFocus={() => {
                    setActiveId(project.id);
                    if (openedProjectId) setOpenedProjectId(project.id);
                  }}
                  onClick={() => {
                    setActiveId(project.id);
                    setOpenedProjectId(project.id);
                  }}
                  className={`text-right text-[15px] transition-colors duration-150 ${
                    isActive
                      ? "text-[#1C1917] underline decoration-[#57493E]/50 underline-offset-4"
                      : "text-[#78716C] hover:text-[#1C1917]"
                  }`}
                >
                  {project.title}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Bottom: Social Links + Last Updated */}
        <footer className="flex items-center justify-between text-[13.5px] text-[#78716C]">
          <div className="flex items-center gap-3">
            <a
              href="https://github.com/jyxnazx-hue"
              target="_blank"
              rel="noreferrer"
              className="link-subtle hover:text-[#1C1917] transition-colors"
            >
              github
            </a>
            <span className="text-[#D6D3D1]">·</span>
            <a
              href="https://x.com"
              target="_blank"
              rel="noreferrer"
              className="link-subtle hover:text-[#1C1917] transition-colors"
            >
              x
            </a>
            <span className="text-[#D6D3D1]">·</span>
            <button
              type="button"
              onClick={handleCopyEmail}
              className="link-subtle hover:text-[#1C1917] transition-colors"
            >
              {copiedEmail ? "copied" : "email"}
            </button>
          </div>

          <span className="text-[13px] text-[#8C857E] italic">
            updated dec 2026
          </span>
        </footer>
      </aside>

      {/* RIGHT PANE: Two Project Covers Stacked Vertically */}
      <section
        aria-live="polite"
        className="flex-1 min-h-[65vh] lg:min-h-screen flex flex-col justify-center px-6 py-10 md:px-14"
      >
        {openedProject ? (
          <div className="w-full max-w-[600px] mx-auto border border-[#44403C]/15 bg-[#FAF9F6] p-7 md:p-9 space-y-5 font-sans">
            <div className="flex items-center justify-between text-[12.5px] text-[#78716C]">
              <span className="font-serif italic text-[14px]">
                {openedProject.title}
              </span>
              <button
                type="button"
                onClick={() => setOpenedProjectId(null)}
                className="link-subtle text-[#57534E] hover:text-[#1C1917]"
              >
                ← back to index
              </button>
            </div>

            <div className="space-y-1">
              <h2 className="text-[17px] font-medium text-[#1C1917]">
                {openedProject.title}
              </h2>
              <p className="text-[13.5px] text-[#57534E]">
                {openedProject.subtitle}
              </p>
            </div>

            <div className="w-full aspect-[16/10] border border-[#44403C]/15 bg-[#F2F0EC]" />

            <p className="text-[13px] leading-relaxed text-[#78716C]">
              {openedProject.info}
            </p>
          </div>
        ) : (
          <div className="w-full max-w-[540px] mx-auto flex flex-col space-y-8">
            {verticalPair.map((project, idx) => (
              <article
                key={project.id}
                onClick={() => {
                  setActiveId(project.id);
                  setOpenedProjectId(project.id);
                }}
                className={`group cursor-pointer transition-opacity duration-200 ${
                  idx === 0 ? "opacity-100" : "opacity-85 hover:opacity-100"
                }`}
              >
                {/* Clean untouched cover placeholder */}
                <div className="w-full aspect-[16/10] border border-[#44403C]/15 bg-[#F2F0EC] transition-colors duration-200 group-hover:border-[#44403C]/35" />

                <div className="mt-3 space-y-0.5 font-sans">
                  <h2 className="font-serif text-[15.5px] font-medium text-[#1C1917]">
                    {project.title}
                  </h2>
                  <p className="text-[13.5px] text-[#57534E] leading-snug">
                    {project.subtitle}
                  </p>
                  <p className="text-[12.5px] text-[#8C857E] leading-relaxed">
                    {project.info}
                  </p>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
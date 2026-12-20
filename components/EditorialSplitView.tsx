import React, { useEffect, useMemo, useRef, useState } from "react";
import { PROJECTS, ProjectItem } from "../projects";

export function EditorialSplitView() {
  const [activeId, setActiveId] = useState<string>(PROJECTS[0].id);
  const [openedProjectId, setOpenedProjectId] = useState<string | null>(null);
  const [copiedEmail, setCopiedEmail] = useState<boolean>(false);

  const hoverTimerRef = useRef<number | null>(null);

  const activeIndex = useMemo(() => {
    const idx = PROJECTS.findIndex((p) => p.id === activeId);
    return idx === -1 ? 0 : idx;
  }, [activeId]);

  const activeProject = PROJECTS[activeIndex];

  const verticalPair = useMemo(() => {
    const nextProject = PROJECTS[(activeIndex + 1) % PROJECTS.length];
    return [activeProject, nextProject];
  }, [activeIndex, activeProject]);

  const openedProject: ProjectItem | null = openedProjectId
    ? PROJECTS.find((p) => p.id === openedProjectId) || null
    : null;

  const scheduleSelect = (id: string) => {
    if (hoverTimerRef.current) window.clearTimeout(hoverTimerRef.current);
    hoverTimerRef.current = window.setTimeout(() => {
      setActiveId(id);
      if (openedProjectId) setOpenedProjectId(id);
    }, 75);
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

  const formatFolio = (projectId: string) => {
    const i = PROJECTS.findIndex((p) => p.id === projectId);
    return `folio ${String(i + 1).padStart(2, "0")}`;
  };

  return (
    <div className="h-screen w-full overflow-hidden bg-[#F8F9FA] text-[#1C1917] font-serif antialiased flex flex-col lg:flex-row">
      {/* LEFT PANE */}
      <aside className="w-full lg:w-[41%] h-full flex flex-col justify-between px-7 py-7 md:px-10 md:py-9 shrink-0 lg:border-r lg:border-[#1C1917]/12">
        {/* Top Row: Plain Name + Quiet Poetic Note */}
        <header className="flex items-baseline justify-between">
          <span className="text-[16px] tracking-tight text-[#1C1917]">
            jyothsna
          </span>
          <span className="text-[12.5px] italic text-[#8A837C]">
            notes in motion
          </span>
        </header>

        {/* Middle Row: Role + One-Liner & Right-Aligned Index */}
        <div className="grid grid-cols-1 sm:grid-cols-12 gap-8 items-start">
          <div className="sm:col-span-7 space-y-2.5">
            <h1 className="text-[22px] leading-snug tracking-tight text-[#1C1917]">
              product designer
            </h1>
            <p className="text-[15px] leading-[1.6] text-[#44403C]">
              designing and building Human-AI interaction systems and
              interactive software.
            </p>
            <p className="text-[13px] italic text-[#78716C]">
              open to full-time roles & contract
            </p>
          </div>

          <nav
            aria-label="Selected works"
            onMouseLeave={() => {
              if (hoverTimerRef.current) window.clearTimeout(hoverTimerRef.current);
            }}
            className="sm:col-span-5 flex flex-col items-start sm:items-end space-y-1.5"
          >
            {PROJECTS.map((project, idx) => {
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
                  className={`group flex items-baseline gap-2.5 text-right text-[15px] transition-colors duration-150 ${
                    isActive
                      ? "text-[#1C1917] underline decoration-[#5C4033]/50 underline-offset-4"
                      : "text-[#78716C] hover:text-[#1C1917]"
                  }`}
                >
                  <span className="text-[11px] italic text-[#9C958E] tabular-nums">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <span>{project.title}</span>
                </button>
              );
            })}
          </nav>
        </div>

        {/* Bottom Row */}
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

          <span className="text-[13px] italic text-[#8A837C] tabular-nums">
            updated dec 2026
          </span>
        </footer>
      </aside>

      {/* RIGHT PANE: Two Generous Covers Fitted Inside Viewport */}
      <section
        aria-live="polite"
        className="flex-1 h-full overflow-hidden flex flex-col justify-center px-6 py-5 md:px-10 lg:px-12"
      >
        {openedProject ? (
          <div className="w-full max-w-[680px] mx-auto border border-[#1C1917]/14 bg-[#F8F9FA] p-7 space-y-4">
            <div className="flex items-center justify-between text-[13px] text-[#78716C]">
              <span className="italic">{formatFolio(openedProject.id)}</span>
              <button
                type="button"
                onClick={() => setOpenedProjectId(null)}
                className="link-subtle text-[#44403C] hover:text-[#1C1917]"
              >
                ← back to index
              </button>
            </div>

            <div className="space-y-0.5">
              <h2 className="text-[19px] text-[#1C1917]">
                {openedProject.title}
              </h2>
              <p className="text-[14px] text-[#57534E]">
                {openedProject.subtitle}
              </p>
            </div>

            <div className="w-full aspect-[16/9] border border-[#1C1917]/14 bg-[#EFF1F3]" />
          </div>
        ) : (
          <div className="w-full max-w-[680px] mx-auto h-full max-h-[90vh] flex flex-col justify-between gap-4">
            {verticalPair.map((project, idx) => (
              <article
                key={project.id}
                onClick={() => {
                  setActiveId(project.id);
                  setOpenedProjectId(project.id);
                }}
                className={`group cursor-pointer flex-1 min-h-0 flex flex-col transition-opacity duration-200 ${
                  idx === 0 ? "opacity-100" : "opacity-85 hover:opacity-100"
                }`}
              >
                <div className="relative flex-1 min-h-0 w-full border border-[#1C1917]/14 bg-[#EFF1F3] transition-colors duration-200 group-hover:border-[#5C4033]/40">
                  <span className="absolute bottom-2.5 right-3 text-[11.5px] italic text-[#8A837C]">
                    {formatFolio(project.id)}
                  </span>
                </div>

                <div className="pt-2 text-center shrink-0">
                  <h2 className="text-[15.5px] leading-tight text-[#1C1917]">
                    {project.title}
                  </h2>
                  <p className="text-[13px] leading-snug text-[#57534E] truncate">
                    {project.subtitle}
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
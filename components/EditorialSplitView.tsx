import React, { useEffect, useRef, useState } from "react";
import { PROJECTS, ProjectItem } from "../projects";

export function EditorialSplitView() {
  const [activeId, setActiveId] = useState<string>(PROJECTS[0].id);
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [openedProjectId, setOpenedProjectId] = useState<string | null>(null);
  const [copiedEmail, setCopiedEmail] = useState<boolean>(false);

  const rightPaneRef = useRef<HTMLElement>(null);
  const cardRefs = useRef<Record<string, HTMLElement | null>>({});

  const hoveredProject: ProjectItem | null = hoveredId
    ? PROJECTS.find((p) => p.id === hoveredId) || null
    : null;

  const openedProject: ProjectItem | null = openedProjectId
    ? PROJECTS.find((p) => p.id === openedProjectId) || null
    : null;

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (openedProjectId) setOpenedProjectId(null);
        else if (hoveredId) setHoveredId(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [openedProjectId, hoveredId]);

  const handleSelectFromIndex = (id: string) => {
    setActiveId(id);
    setHoveredId(null);
    if (openedProjectId) {
      setOpenedProjectId(id);
      return;
    }
    const target = cardRefs.current[id];
    const container = rightPaneRef.current;
    if (target && container) {
      container.scrollTo({
        top: target.offsetTop - 36,
        behavior: "smooth",
      });
    }
  };

  const handleCopyEmail = () => {
    navigator.clipboard?.writeText("hello@jyothsna.xyz");
    setCopiedEmail(true);
    window.setTimeout(() => setCopiedEmail(false), 1800);
  };

  return (
    <div className="min-h-screen lg:h-screen w-full lg:overflow-hidden bg-[#F5F5F5] text-[#1A1715] font-serif antialiased grid grid-cols-1 lg:grid-cols-2">
      {/* LEFT PANE */}
      <aside className="h-full flex flex-col justify-between px-7 py-8 md:px-11 md:py-10 lg:border-r lg:border-[#1A1715]/14 shrink-0">
        <header className="flex items-baseline justify-between">
          <span className="text-[16px] tracking-tight text-[#1A1715]">
            jyothsna
          </span>
        </header>

        <div className="my-10 lg:my-0 grid grid-cols-1 sm:grid-cols-12 gap-8 items-start">
          <div className="sm:col-span-7 space-y-2.5">
            <h1 className="text-[22px] leading-snug tracking-tight text-[#1A1715]">
              product designer
            </h1>
            <p className="text-[15px] leading-[1.6] text-[#3B3632]">
              designing and building Human-AI interaction systems and
              interactive software.
            </p>
            <p className="text-[13px] italic text-[#4E4842]">
              open to full-time roles & contract
            </p>
          </div>

          <nav
            aria-label="Selected works"
            onMouseLeave={() => setHoveredId(null)}
            className="sm:col-span-5 flex flex-col items-start sm:items-end space-y-1.5"
          >
            {PROJECTS.map((project, idx) => {
              const isSelected = project.id === activeId;
              const isHovered = project.id === hoveredId;
              return (
                <button
                  key={project.id}
                  type="button"
                  onMouseEnter={() => setHoveredId(project.id)}
                  onFocus={() => setHoveredId(project.id)}
                  onClick={() => handleSelectFromIndex(project.id)}
                  className={`index-item group flex items-baseline gap-2.5 text-right text-[15px] ${
                    isHovered || isSelected
                      ? "text-[#1A1715]"
                      : "text-[#4A4540] hover:text-[#1A1715]"
                  }`}
                >
                  <span className="text-[11px] italic text-[#6B635B] group-hover:text-[#5C4033] transition-colors tabular-nums">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <span
                    className={
                      isSelected
                        ? "underline decoration-[#5C4033]/55 underline-offset-4"
                        : ""
                    }
                  >
                    {project.title}
                  </span>
                </button>
              );
            })}
          </nav>
        </div>

        <footer className="flex items-center justify-between text-[13.5px] text-[#4E4842]">
          <div className="flex items-center gap-3">
            <a
              href="https://github.com/jyxnazx-hue"
              target="_blank"
              rel="noreferrer"
              className="link-subtle hover:text-[#1A1715] transition-colors"
            >
              github
            </a>
            <span className="text-[#C7C2BC]">·</span>
            <a
              href="https://x.com"
              target="_blank"
              rel="noreferrer"
              className="link-subtle hover:text-[#1A1715] transition-colors"
            >
              x
            </a>
            <span className="text-[#C7C2BC]">·</span>
            <button
              type="button"
              onClick={handleCopyEmail}
              className="link-subtle hover:text-[#1A1715] transition-colors"
            >
              {copiedEmail ? "copied" : "email"}
            </button>
          </div>

          <span className="text-[13px] italic text-[#4E4842] tabular-nums">
            updated dec 2026
          </span>
        </footer>
      </aside>

      {/* RIGHT PANE: Scrollable Feed + Poetic Dot + Separate Hover Preview */}
      <div className="relative h-full overflow-hidden">
        {/* Poetic dot along the right split edge */}
        <span
          aria-hidden="true"
          className={`pointer-events-none hidden lg:block fixed left-[50%] -translate-x-1/2 z-30 h-[7px] w-[7px] rounded-full bg-[#5C4033]/75 transition-all duration-200 ease-out ${
            hoveredId ? "opacity-100 scale-100" : "opacity-60 scale-90"
          }`}
          style={{
            top: `${
              34 +
              Math.max(
                0,
                PROJECTS.findIndex((p) => p.id === (hoveredId || activeId))
              ) *
                4.2
            }%`,
          }}
        />

        {/* Separate Hover Preview Layer (does not reset or hijack right scroll) */}
        {hoveredProject && !openedProject && (
          <div className="pointer-events-none absolute inset-0 z-20 bg-[#F5F5F5]/95 flex flex-col items-center justify-center px-6 py-9 md:px-12">
            <article className="w-[540px] max-w-full flex flex-col items-center">
              <div className="w-[540px] max-w-full h-[380px] border border-[#5C4033]/35 bg-[#EAEAEA]" />
              <div className="mt-3 text-center space-y-0.5">
                <h2 className="text-[15.5px] text-[#1A1715]">
                  {hoveredProject.title}
                </h2>
                <p className="text-[13.5px] text-[#4E4842]">
                  {hoveredProject.subtitle}
                </p>
              </div>
            </article>
          </div>
        )}

        <main
          ref={rightPaneRef}
          className="editorial-scroll h-full overflow-y-auto px-6 py-9 md:px-12 flex flex-col items-center"
        >
          {openedProject ? (
            <article className="w-[540px] max-w-full my-auto space-y-4">
              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={() => setOpenedProjectId(null)}
                  className="link-subtle text-[13.5px] text-[#4E4842] hover:text-[#1A1715]"
                >
                  close
                </button>
              </div>

              <div className="w-[540px] max-w-full h-[380px] border border-[#1A1715]/16 bg-[#EAEAEA]" />

              <div className="text-center space-y-1">
                <h2 className="text-[16px] text-[#1A1715]">
                  {openedProject.title}
                </h2>
                <p className="text-[13.5px] text-[#4E4842]">
                  {openedProject.subtitle}
                </p>
              </div>
            </article>
          ) : (
            <div className="w-[540px] max-w-full flex flex-col gap-12 pb-12">
              {PROJECTS.map((project) => (
                <article
                  key={project.id}
                  ref={(el) => {
                    cardRefs.current[project.id] = el;
                  }}
                  onClick={() => {
                    setActiveId(project.id);
                    setOpenedProjectId(project.id);
                  }}
                  className="group cursor-pointer flex flex-col items-center"
                >
                  <div className="w-[540px] max-w-full h-[380px] border border-[#1A1715]/16 bg-[#EAEAEA] transition-colors duration-150 group-hover:border-[#5C4033]/45" />

                  <div className="mt-3 text-center space-y-0.5">
                    <h2 className="text-[15.5px] text-[#1A1715]">
                      {project.title}
                    </h2>
                    <p className="text-[13.5px] text-[#4E4842]">
                      {project.subtitle}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
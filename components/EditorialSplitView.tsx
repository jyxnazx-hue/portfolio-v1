import React, { useCallback, useEffect, useRef, useState } from "react";
import { PROJECTS, ProjectItem } from "../projects";

export function EditorialSplitView() {
  const [activeId, setActiveId] = useState<string>(PROJECTS[0].id);
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [openedProjectId, setOpenedProjectId] = useState<string | null>(null);
  const [copiedEmail, setCopiedEmail] = useState<boolean>(false);
  const [dotTop, setDotTop] = useState<number | null>(null);

  const indexBtnRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const wheelLockRef = useRef<number>(0);

  const displayId = hoveredId || activeId;
  const displayIndex = Math.max(
    0,
    PROJECTS.findIndex((p) => p.id === displayId)
  );
  const stageProject: ProjectItem = PROJECTS[displayIndex];

  const openedProject: ProjectItem | null = openedProjectId
    ? PROJECTS.find((p) => p.id === openedProjectId) || null
    : null;

  const updateDotPosition = useCallback((id: string) => {
    const btn = indexBtnRefs.current[id];
    if (!btn) return;
    const rect = btn.getBoundingClientRect();
    setDotTop(rect.top + rect.height / 2);
  }, []);

  useEffect(() => {
    updateDotPosition(displayId);
    const onResize = () => updateDotPosition(displayId);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [displayId, updateDotPosition]);

  const stepProject = useCallback(
    (delta: number) => {
      const baseIndex = PROJECTS.findIndex((p) => p.id === activeId);
      const safeBase = baseIndex === -1 ? 0 : baseIndex;
      const nextIndex = (safeBase + delta + PROJECTS.length) % PROJECTS.length;
      const nextId = PROJECTS[nextIndex].id;
      setHoveredId(null);
      setActiveId(nextId);
      if (openedProjectId) {
        setOpenedProjectId(nextId);
      }
    },
    [activeId, openedProjectId]
  );

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (openedProjectId) setOpenedProjectId(null);
        else if (hoveredId) setHoveredId(null);
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        stepProject(1);
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        stepProject(-1);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [openedProjectId, hoveredId, stepProject]);

  const handleStageWheel = (e: React.WheelEvent<HTMLElement>) => {
    if (openedProject) return;
    if (Math.abs(e.deltaY) < 18) return;
    const now = Date.now();
    if (now - wheelLockRef.current < 320) return;
    wheelLockRef.current = now;
    stepProject(e.deltaY > 0 ? 1 : -1);
  };

  const handleResetHome = () => {
    setOpenedProjectId(null);
    setHoveredId(null);
    setActiveId(PROJECTS[0].id);
  };

  const handleCopyEmail = () => {
    navigator.clipboard?.writeText("hello@jyothsna.xyz");
    setCopiedEmail(true);
    window.setTimeout(() => setCopiedEmail(false), 1800);
  };

  return (
    <div className="min-h-screen lg:h-screen w-full lg:overflow-hidden bg-[#F5F5F5] text-[#1A1715] font-serif antialiased grid grid-cols-1 lg:grid-cols-[38%_62%]">
      {/* LEFT RAIL: Top Name, Horizontal Band (Designation + Index), Footer */}
      <aside className="h-full flex flex-col justify-between px-7 py-8 md:px-10 md:py-9 lg:border-r lg:border-[#1A1715]/14 shrink-0">
        <header className="flex items-baseline justify-between">
          <button
            type="button"
            onClick={handleResetHome}
            className="text-[16px] tracking-tight text-[#1A1715] hover:opacity-75 transition-opacity"
          >
            jyothsna
          </button>
        </header>

        {/* Same horizontal band: designation on the left, index tucked beside it */}
        <div className="my-10 lg:my-0 grid grid-cols-1 sm:grid-cols-[1.15fr_0.85fr] gap-8 items-center">
          <div className="space-y-2.5">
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
            className="flex flex-col items-start sm:items-end space-y-1.5"
          >
            {PROJECTS.map((project, idx) => {
              const isSelected = project.id === activeId;
              const isHovered = project.id === hoveredId;
              return (
                <button
                  key={project.id}
                  ref={(el) => {
                    indexBtnRefs.current[project.id] = el;
                  }}
                  type="button"
                  onMouseEnter={() => setHoveredId(project.id)}
                  onFocus={() => setHoveredId(project.id)}
                  onClick={() => {
                    setActiveId(project.id);
                    setHoveredId(null);
                    setOpenedProjectId(project.id);
                  }}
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

      {/* RIGHT STAGE: Quiet Single Plate + Whitespace */}
      <main
        onWheel={handleStageWheel}
        className="relative h-full flex flex-col items-center justify-center px-7 py-10 md:px-14"
      >
        {/* Poetic dot anchored to the 38% divider seam */}
        {dotTop !== null && (
          <span
            aria-hidden="true"
            className={`pointer-events-none hidden lg:block fixed left-[38%] -translate-x-1/2 -translate-y-1/2 z-30 h-1.75 w-1.75 rounded-full bg-[#5C4033]/80 transition-[top,opacity,transform] duration-200 ease-out ${
              hoveredId ? "opacity-100 scale-100" : "opacity-65 scale-90"
            }`}
            style={{ top: `${dotTop}px` }}
          />
        )}

        {openedProject ? (
          <article className="w-135 max-w-full flex flex-col items-center space-y-4">
            <div className="w-full flex justify-end">
              <button
                type="button"
                onClick={() => setOpenedProjectId(null)}
                className="link-subtle text-[13.5px] text-[#4E4842] hover:text-[#1A1715]"
              >
                close
              </button>
            </div>

            <div className="specimen-plate w-135 max-w-full h-95 border border-[#5C4033]/40 shadow-[0_12px_36px_rgba(26,23,21,0.06)]" />

            <div className="text-center space-y-0.5">
              <h2 className="text-[16px] text-[#1A1715]">
                {openedProject.title}
              </h2>
              <p className="text-[13.5px] text-[#4E4842]">
                {openedProject.subtitle}
              </p>
            </div>
          </article>
        ) : (
          <article
            onClick={() => {
              setActiveId(stageProject.id);
              setOpenedProjectId(stageProject.id);
            }}
            className="group cursor-pointer w-135 max-w-full flex flex-col items-center"
          >
            <div
              className={`specimen-plate w-135 max-w-full h-95 border transition-colors duration-200 ${
                hoveredId
                  ? "border-[#5C4033]/45 shadow-[0_12px_36px_rgba(26,23,21,0.06)]"
                  : "border-[#1A1715]/16 group-hover:border-[#5C4033]/40"
              }`}
            />

            <div className="mt-3.5 text-center space-y-0.5">
              <h2 className="text-[16px] text-[#1A1715]">
                {stageProject.title}
              </h2>
              <p className="text-[13.5px] text-[#4E4842]">
                {stageProject.subtitle}
              </p>
            </div>

            <div
              onClick={(e) => e.stopPropagation()}
              className="mt-6 flex items-center gap-3 text-[13px] italic text-[#5C554E]"
            >
              <button
                type="button"
                onClick={() => stepProject(-1)}
                className="link-subtle hover:text-[#1A1715] transition-colors"
              >
                prev
              </button>
              <span className="text-[#C7C2BC]">·</span>
              <button
                type="button"
                onClick={() => stepProject(1)}
                className="link-subtle hover:text-[#1A1715] transition-colors"
              >
                next
              </button>
            </div>
          </article>
        )}
      </main>
    </div>
  );
}
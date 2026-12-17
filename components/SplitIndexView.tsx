import React, { useEffect, useRef, useState } from "react";
import { PROJECTS, ProjectItem } from "../projects";
import { LeafMark } from "./LeafMark";

export function SplitIndexView() {
  const [activeId, setActiveId] = useState<string>(PROJECTS[0].id);
  const [openedProjectId, setOpenedProjectId] = useState<string | null>(null);
  const [leftWidth, setLeftWidth] = useState<number>(44);
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const [showAbout, setShowAbout] = useState<boolean>(false);
  const [showTrinkets, setShowTrinkets] = useState<boolean>(false);
  const [copiedEmail, setCopiedEmail] = useState<boolean>(false);

  const containerRef = useRef<HTMLDivElement>(null);

  const activeProject: ProjectItem =
    PROJECTS.find((p) => p.id === activeId) || PROJECTS[0];

  const openedProject: ProjectItem | null = openedProjectId
    ? PROJECTS.find((p) => p.id === openedProjectId) || null
    : null;

  // Hovering opens/switches the preview cleanly without scrolling
  const handleSelectPreview = (id: string) => {
    setActiveId(id);
    if (openedProjectId) {
      setOpenedProjectId(id);
    }
  };

  // Clicking opens the project's case study in the right pane
  const handleOpenCaseStudy = (id: string) => {
    setActiveId(id);
    setOpenedProjectId(id);
  };

  // Keyboard navigation (ArrowUp / ArrowDown to switch, Enter to open/close)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowDown" || e.key === "ArrowUp") {
        const idx = PROJECTS.findIndex((p) => p.id === activeId);
        if (idx === -1) return;

        e.preventDefault();
        const nextIdx =
          e.key === "ArrowDown"
            ? (idx + 1) % PROJECTS.length
            : (idx - 1 + PROJECTS.length) % PROJECTS.length;
        const nextId = PROJECTS[nextIdx].id;
        setActiveId(nextId);
        if (openedProjectId) {
          setOpenedProjectId(nextId);
        }
      } else if (e.key === "Enter" && document.activeElement?.tagName === "BODY") {
        setOpenedProjectId((prev) => (prev ? null : activeId));
      } else if (e.key === "Escape" && openedProjectId) {
        setOpenedProjectId(null);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeId, openedProjectId]);

  // Draggable vertical divider
  useEffect(() => {
    if (!isDragging) return;

    const onMouseMove = (e: MouseEvent) => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const pct = ((e.clientX - rect.left) / rect.width) * 100;
      setLeftWidth(Math.min(54, Math.max(38, pct)));
    };

    const onMouseUp = () => setIsDragging(false);

    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("mouseup", onMouseUp);
    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mouseup", onMouseUp);
    };
  }, [isDragging]);

  const handleCopyEmail = () => {
    navigator.clipboard?.writeText("hello@jyothsna.xyz");
    setCopiedEmail(true);
    window.setTimeout(() => setCopiedEmail(false), 1800);
  };

  return (
    <div
      ref={containerRef}
      className="min-h-screen w-full bg-[#FAF9F7] text-[#1C1917] font-serif antialiased flex flex-col lg:flex-row selection:bg-[#6E4A34]/15"
    >
      {/* LEFT PANE: Identity, Spacious Gap, Snug Right-Aligned Project Index, Meta */}
      <aside
        style={{ "--left-w": `${leftWidth}%` } as React.CSSProperties}
        className="w-full lg:w-[var(--left-w)] lg:min-h-screen flex flex-col justify-between px-7 py-8 md:px-11 md:py-10 shrink-0"
      >
        {/* Top Row: Mark + Trinkets */}
        <header className="flex items-center justify-between">
          <div className="-ml-2">
            <LeafMark />
          </div>
          <button
            type="button"
            data-cursor="link"
            onClick={() => {
              setShowTrinkets((v) => !v);
              setShowAbout(false);
            }}
            className="text-[14px] text-[#6E655F] hover:text-[#3E2723] transition-colors"
          >
            {showTrinkets ? "close trinkets ×" : "trinkets"}
          </button>
        </header>

        {/* Optional Trinkets Drawer */}
        {showTrinkets && (
          <div className="my-5 rounded-md border border-[#6E4A34]/15 bg-[#F5F2EC]/70 p-4 text-[14px] leading-relaxed text-[#57534E] space-y-2 animate-stage-enter">
            <div className="flex items-center justify-between text-[12px] text-[#78716C]">
              <span>coded curiosities & micro-studies</span>
              <span>01 — 03</span>
            </div>
            <ul className="space-y-1.5 text-[14px] text-[#292524]">
              <li className="flex justify-between">
                <span>elastic rope typography</span>
                <span className="text-[#8C7F76] italic">spring physics</span>
              </li>
              <li className="flex justify-between">
                <span>pigment-reactive gallery light</span>
                <span className="text-[#8C7F76] italic">shader / canvas</span>
              </li>
              <li className="flex justify-between">
                <span>llms.txt machine index</span>
                <span className="text-[#8C7F76] italic">semantic spec</span>
              </li>
            </ul>
          </div>
        )}

        {/* Middle Row: Wider Gap Between Bio (Left) and Project Titles Snug to Divider (Right) */}
        <div className="my-12 lg:my-0 grid grid-cols-1 sm:grid-cols-12 gap-10 sm:gap-12 items-start">
          {/* Left Bio Block */}
          <div className="sm:col-span-7 space-y-3">
            <h1 className="text-[18px] font-medium tracking-tight text-[#1C1917]">
              Jyothsna
            </h1>
            <p className="text-[15px] leading-[1.65] text-[#44403C]">
              Designing and building tactile Human-AI interaction systems and
              spatial tools from first principles.
            </p>
            <div className="pt-1">
              <button
                type="button"
                data-cursor="link"
                onClick={() => {
                  setShowAbout((v) => !v);
                  setShowTrinkets(false);
                }}
                className="inline-flex items-center gap-1.5 text-[14px] text-[#78716C] hover:text-[#3E2723] transition-colors"
              >
                <span>{showAbout ? "less about me" : "more about me"}</span>
                <span aria-hidden="true">{showAbout ? "↑" : "→"}</span>
              </button>
            </div>

            {showAbout && (
              <div className="pt-2.5 border-t border-[#6E4A34]/15 text-[14px] leading-relaxed text-[#57534E] space-y-2 animate-stage-enter">
                <p>
                  Product designer and coded-prototype builder focused on
                  non-destructive AI workflows, spatial canvases, and clear
                  human agency.
                </p>
                <p className="text-[13px] text-[#78716C] italic">
                  hover to preview · click to open · ↑ / ↓ to step
                </p>
              </div>
            )}
          </div>

          {/* Right Project List Snug Right Next to Divider */}
          <nav
            aria-label="Selected works"
            className="sm:col-span-5 flex flex-col items-start sm:items-end sm:pr-2 space-y-2"
          >
            {PROJECTS.map((project) => {
              const isActive = project.id === activeId;
              const isOpened = project.id === openedProjectId;
              return (
                <button
                  key={project.id}
                  type="button"
                  data-cursor="link"
                  onMouseEnter={() => handleSelectPreview(project.id)}
                  onFocus={() => handleSelectPreview(project.id)}
                  onClick={() => handleOpenCaseStudy(project.id)}
                  className={`group flex items-center gap-2.5 text-right text-[15px] transition-colors duration-200 ${
                    isActive
                      ? "text-[#1C1917] font-medium"
                      : "text-[#78716C] hover:text-[#292524]"
                  }`}
                >
                  <span>
                    {project.title}
                    {isOpened ? " ↗" : ""}
                  </span>
                  <span
                    aria-hidden="true"
                    className={`h-[5px] w-[5px] rounded-full bg-[#6E4A34] transition-all duration-200 ${
                      isActive
                        ? "opacity-85 scale-100"
                        : "opacity-0 scale-50 group-hover:opacity-45 group-hover:scale-90"
                    }`}
                  />
                </button>
              );
            })}
          </nav>
        </div>

        {/* Bottom Row: Social Links + Last Updated */}
        <footer className="flex items-center justify-between text-[13.5px] text-[#78716C]">
          <div className="flex items-center gap-3">
            <span
              data-cursor="link"
              className="social-underline hover:text-[#3E2723] transition-colors"
            >
              github
            </span>
            <span className="text-[#D6CFC7]">·</span>
            <span
              data-cursor="link"
              className="social-underline hover:text-[#3E2723] transition-colors"
            >
              x
            </span>
            <span className="text-[#D6CFC7]">·</span>
            <button
              type="button"
              data-cursor="link"
              onClick={handleCopyEmail}
              className="social-underline hover:text-[#3E2723] transition-colors"
            >
              {copiedEmail ? "copied" : "email"}
            </button>
          </div>

          <span className="text-[13px] text-[#9C948C] italic">
            updated dec 2026
          </span>
        </footer>
      </aside>

      {/* DRAGGABLE VERTICAL HAIRLINE DIVIDER */}
      <div
        role="separator"
        aria-orientation="vertical"
        aria-label="Resize split view"
        onMouseDown={() => setIsDragging(true)}
        className="hidden lg:flex w-3 -ml-1.5 z-20 items-center justify-center group select-none"
      >
        <div
          className={`h-full w-[1px] transition-colors duration-200 ${
            isDragging
              ? "bg-[#5C4033]/55"
              : "bg-[#6E4A34]/15 group-hover:bg-[#5C4033]/40"
          }`}
        />
      </div>

      {/* RIGHT PANE: Static Split Stage (Opens Active Project on Hover, Case Study on Click) */}
      <section
        aria-live="polite"
        className="flex-1 min-h-[60vh] lg:min-h-screen flex flex-col items-center justify-center px-6 py-12 md:px-14"
      >
        {openedProject ? (
          <div
            key={`case-${openedProject.id}`}
            className="w-full max-w-[600px] rounded-[3px] border border-[#6E4A34]/16 bg-[#FAF9F7] p-7 md:p-9 space-y-5 animate-stage-enter font-sans"
          >
            <div className="flex items-center justify-between text-[12.5px] text-[#78716C]">
              <span className="font-serif italic text-[14px]">
                case study · {openedProject.title}
              </span>
              <button
                type="button"
                data-cursor="link"
                onClick={() => setOpenedProjectId(null)}
                className="text-[#57534E] hover:text-[#3E2723] transition-colors"
              >
                ← back to preview
              </button>
            </div>

            <div className="space-y-1.5">
              <h2 className="text-[18px] font-medium text-[#1C1917]">
                {openedProject.title}
              </h2>
              <p className="text-[14px] text-[#57534E]">
                {openedProject.subtitle}
              </p>
            </div>

            <div className="w-full aspect-[16/10] rounded-[3px] border border-[#6E4A34]/14 bg-[#F3F1ED]" />

            <p className="text-[13.5px] leading-relaxed text-[#57534E]">
              {openedProject.info}
            </p>
          </div>
        ) : (
          <div
            key={`preview-${activeProject.id}`}
            className="w-full max-w-[600px] flex flex-col items-center animate-stage-enter"
          >
            {/* Clean Untouched Placeholder Box */}
            <div className="relative w-full aspect-[16/10] rounded-[3px] border border-[#6E4A34]/16 bg-[#F3F1ED]">
              <span
                aria-hidden="true"
                className="absolute top-2.5 left-3 text-[11px] text-[#6E4A34]/40"
              >
                ⌜
              </span>
              <span
                aria-hidden="true"
                className="absolute top-2.5 right-3 text-[11px] text-[#6E4A34]/40"
              >
                ⌝
              </span>
              <span
                aria-hidden="true"
                className="absolute bottom-2.5 left-3 text-[11px] text-[#6E4A34]/40"
              >
                ⌞
              </span>
              <span
                aria-hidden="true"
                className="absolute bottom-2.5 right-3 text-[11px] text-[#6E4A34]/40"
              >
                ⌟
              </span>
            </div>

            {/* Title, Subtitle & Extra Info Below */}
            <div className="mt-5 text-center space-y-1.5 max-w-md">
              <h2 className="text-[15.5px] font-medium text-[#1C1917]">
                {activeProject.title}
              </h2>
              <p className="text-[14px] text-[#57534E]">
                {activeProject.subtitle}
              </p>
              <p className="text-[13px] text-[#8C7F76] leading-relaxed">
                {activeProject.info}
              </p>
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
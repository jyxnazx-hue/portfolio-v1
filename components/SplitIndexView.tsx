import React, { useEffect, useRef, useState } from "react";
import { PROJECTS, ProjectItem } from "../projects";
import { LeafMark } from "./LeafMark";

export function SplitIndexView() {
  const [activeId, setActiveId] = useState<string>(PROJECTS[0].id);
  const [displayedId, setDisplayedId] = useState<string>(PROJECTS[0].id);
  const [isFadingPreview, setIsFadingPreview] = useState<boolean>(false);
  const [openedProjectId, setOpenedProjectId] = useState<string | null>(null);
  const [leftWidth, setLeftWidth] = useState<number>(44);
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const [showAbout, setShowAbout] = useState<boolean>(false);
  const [showTrinkets, setShowTrinkets] = useState<boolean>(false);
  const [copiedEmail, setCopiedEmail] = useState<boolean>(false);

  const containerRef = useRef<HTMLDivElement>(null);
  const hoverTimerRef = useRef<number | null>(null);
  const swapTimerRef = useRef<number | null>(null);

  const activeProject: ProjectItem =
    PROJECTS.find((p) => p.id === activeId) || PROJECTS[0];

  const previewProject: ProjectItem =
    PROJECTS.find((p) => p.id === displayedId) || activeProject;

  const openedProject: ProjectItem | null = openedProjectId
    ? PROJECTS.find((p) => p.id === openedProjectId) || null
    : null;

  const commitPreviewId = (id: string) => {
    setActiveId(id);
    if (openedProjectId) {
      setOpenedProjectId(id);
      setDisplayedId(id);
      return;
    }
    if (id === displayedId) return;

    if (swapTimerRef.current) {
      window.clearTimeout(swapTimerRef.current);
    }

    setIsFadingPreview(true);
    swapTimerRef.current = window.setTimeout(() => {
      setDisplayedId(id);
      setIsFadingPreview(false);
    }, 90);
  };

  const handleHoverProject = (id: string) => {
    if (hoverTimerRef.current) {
      window.clearTimeout(hoverTimerRef.current);
    }
    hoverTimerRef.current = window.setTimeout(() => {
      commitPreviewId(id);
    }, 60);
  };

  const handleLeaveProjectList = () => {
    if (hoverTimerRef.current) {
      window.clearTimeout(hoverTimerRef.current);
    }
  };

  const handleOpenCaseStudy = (id: string) => {
    if (hoverTimerRef.current) {
      window.clearTimeout(hoverTimerRef.current);
    }
    setActiveId(id);
    setDisplayedId(id);
    setIsFadingPreview(false);
    setOpenedProjectId(id);
  };

  useEffect(() => {
    return () => {
      if (hoverTimerRef.current) window.clearTimeout(hoverTimerRef.current);
      if (swapTimerRef.current) window.clearTimeout(swapTimerRef.current);
    };
  }, []);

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
        commitPreviewId(PROJECTS[nextIdx].id);
      } else if (e.key === "Enter" && document.activeElement?.tagName === "BODY") {
        setOpenedProjectId((prev) => (prev ? null : activeId));
      } else if (e.key === "Escape" && openedProjectId) {
        setOpenedProjectId(null);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeId, openedProjectId, displayedId]);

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
      {/* LEFT PANE: Identity, Snug Right-Aligned Project Index, Meta */}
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
          <div className="my-5 rounded-md border border-[#6E4A34]/15 bg-[#F5F2EC]/70 p-4 text-[14px] leading-relaxed text-[#57534E] space-y-2">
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

        {/* Middle Row: Bio on Left + Project Titles Snug to Divider on Right */}
        <div className="my-12 lg:my-0 grid grid-cols-1 sm:grid-cols-12 gap-10 sm:gap-12 items-start">
          {/* Left Bio Block */}
          <div className="sm:col-span-7 space-y-3">
            <h1 className="text-[18px] font-medium tracking-tight text-[#1C1917]">
              jyothsna
            </h1>
            <p className="text-[15px] leading-[1.65] text-[#44403C]">
              designing and building Human-AI interaction systems and working
              software.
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
              <div className="pt-2.5 border-t border-[#6E4A34]/15 text-[14px] leading-relaxed text-[#57534E] space-y-2">
                <p>
                  product designer and coded-prototype builder working on
                  Human-AI workflows, spatial canvases, and non-destructive
                  editing tools.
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
            onMouseLeave={handleLeaveProjectList}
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
                  onMouseEnter={() => handleHoverProject(project.id)}
                  onFocus={() => commitPreviewId(project.id)}
                  onClick={() => handleOpenCaseStudy(project.id)}
                  className={`group flex items-center gap-2.5 text-right text-[15px] transition-colors duration-150 ${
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
                    className={`h-[5px] w-[5px] rounded-full bg-[#6E4A34] transition-all duration-150 ${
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

      {/* RIGHT PANE: Flicker-Free Preview Stage & Case Study View */}
      <section
        aria-live="polite"
        className="flex-1 min-h-[60vh] lg:min-h-screen flex flex-col items-center justify-center px-6 py-12 md:px-14"
      >
        {openedProject ? (
          <div className="w-full max-w-[600px] rounded-[3px] border border-[#6E4A34]/16 bg-[#FAF9F7] p-7 md:p-9 space-y-5 font-sans">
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
          <div className="w-full max-w-[600px] flex flex-col items-center">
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

            {/* Title, Subtitle & Extra Info Below (Smooth Cross-Fade, No Remount) */}
            <div
              className={`mt-5 text-center space-y-1.5 max-w-md transition-opacity duration-150 ${
                isFadingPreview ? "opacity-40" : "opacity-100"
              }`}
            >
              <h2 className="text-[15.5px] font-medium text-[#1C1917]">
                {previewProject.title}
              </h2>
              <p className="text-[14px] text-[#57534E]">
                {previewProject.subtitle}
              </p>
              <p className="text-[13px] text-[#8C7F76] leading-relaxed">
                {previewProject.info}
              </p>
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
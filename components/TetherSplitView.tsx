import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import { PROJECTS, ProjectItem } from "../projects";
import { LeafMark } from "./LeafMark";

interface LeaderCoords {
  startX: number;
  startY: number;
  elbowX: number;
  endX: number;
  endY: number;
}

export function TetherSplitView() {
  const [activeId, setActiveId] = useState<string>("semantic-locks");
  const [openedProjectId, setOpenedProjectId] = useState<string | null>(null);
  const [showAbout, setShowAbout] = useState<boolean>(false);
  const [showTrinkets, setShowTrinkets] = useState<boolean>(false);
  const [copiedEmail, setCopiedEmail] = useState<boolean>(false);
  const [leader, setLeader] = useState<LeaderCoords | null>(null);

  const stageRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const hoverTimerRef = useRef<number | null>(null);

  const activeProject: ProjectItem =
    PROJECTS.find((p) => p.id === activeId) || PROJECTS[0];

  const openedProject: ProjectItem | null = openedProjectId
    ? PROJECTS.find((p) => p.id === openedProjectId) || null
    : null;

  const updateLeader = () => {
    const stage = stageRef.current;
    const frame = frameRef.current;
    const activeBtn = itemRefs.current[activeId];
    if (!stage || !frame || !activeBtn || openedProject) {
      setLeader(null);
      return;
    }

    const stageRect = stage.getBoundingClientRect();
    const btnRect = activeBtn.getBoundingClientRect();
    const frameRect = frame.getBoundingClientRect();

    const startX = btnRect.right - stageRect.left + 10;
    const startY = btnRect.top + btnRect.height / 2 - stageRect.top;
    const endX = frameRect.left - stageRect.left;
    const endY = frameRect.top + frameRect.height * 0.56 - stageRect.top;
    const elbowX = startX + Math.max(24, (endX - startX) * 0.45);

    setLeader({ startX, startY, elbowX, endX, endY });
  };

  useLayoutEffect(() => {
    updateLeader();
  }, [activeId, openedProject, showAbout, showTrinkets]);

  useEffect(() => {
    const onResize = () => updateLeader();
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [activeId, openedProject]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const idx = PROJECTS.findIndex((p) => p.id === activeId);
      if (e.key === "ArrowDown" || e.key === "ArrowUp") {
        e.preventDefault();
        const nextIdx =
          e.key === "ArrowDown"
            ? (idx + 1) % PROJECTS.length
            : (idx - 1 + PROJECTS.length) % PROJECTS.length;
        const nextId = PROJECTS[nextIdx].id;
        setActiveId(nextId);
        if (openedProjectId) setOpenedProjectId(nextId);
      } else if (e.key === "Escape" && openedProjectId) {
        setOpenedProjectId(null);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeId, openedProjectId]);

  const scheduleSelect = (id: string) => {
    if (hoverTimerRef.current) window.clearTimeout(hoverTimerRef.current);
    hoverTimerRef.current = window.setTimeout(() => {
      setActiveId(id);
      if (openedProjectId) setOpenedProjectId(id);
    }, 65);
  };

  useEffect(() => {
    return () => {
      if (hoverTimerRef.current) window.clearTimeout(hoverTimerRef.current);
    };
  }, []);

  const handleCopyEmail = () => {
    navigator.clipboard?.writeText("hello@jyothsna.xyz");
    setCopiedEmail(true);
    window.setTimeout(() => setCopiedEmail(false), 1800);
  };

  const activeIndexNumber = String(
    Math.max(1, PROJECTS.findIndex((p) => p.id === activeProject.id) + 1)
  ).padStart(2, "0");

  return (
    <div
      ref={stageRef}
      className="relative min-h-screen w-full bg-[#F7F4EE] text-[#2A211B] font-serif antialiased flex flex-col lg:flex-row selection:bg-[#543A29]/15"
    >
      {/* TECHNICAL CALLOUT LEADER / TETHER */}
      {leader && (
        <svg
          aria-hidden="true"
          className="pointer-events-none hidden lg:block absolute inset-0 z-10 h-full w-full overflow-visible"
        >
          <path
            d={`M ${leader.startX} ${leader.startY} L ${leader.elbowX} ${leader.startY} L ${leader.elbowX} ${leader.endY} L ${leader.endX} ${leader.endY}`}
            fill="none"
            stroke="rgba(84, 58, 41, 0.34)"
            strokeWidth="1"
            className="transition-all duration-300 ease-out"
          />
          <circle
            cx={leader.startX - 4}
            cy={leader.startY}
            r="2.4"
            fill="#543A29"
            className="transition-all duration-300 ease-out"
          />
          <circle
            cx={leader.endX}
            cy={leader.endY}
            r="2"
            fill="#543A29"
            className="transition-all duration-300 ease-out"
          />
        </svg>
      )}

      {/* LEFT RAIL */}
      <aside className="relative z-20 w-full lg:w-[45%] lg:min-h-screen flex flex-col justify-between px-7 py-8 md:px-11 md:py-10 shrink-0">
        {/* Top Row: Star Mark + Trinkets */}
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
            className="text-[14px] text-[#6B5B51] hover:text-[#2A211B] transition-colors"
          >
            {showTrinkets ? "close trinkets ×" : "trinkets"}
          </button>
        </header>

        {showTrinkets && (
          <div className="my-4 max-w-sm border border-[#543A29]/18 bg-[#FAF8F4] p-4 text-[13.5px] text-[#5C4E45] space-y-1.5 font-sans">
            <div className="flex justify-between text-[11.5px] text-[#85776C]">
              <span>trinkets</span>
              <span>01 — 03</span>
            </div>
            <p>elastic rope typography · pigment gallery light · llms.txt</p>
          </div>
        )}

        {/* Identity + Project Index */}
        <div className="my-10 lg:my-0 space-y-8">
          <div className="max-w-sm space-y-1.5">
            <h1 className="text-[19px] tracking-tight text-[#2A211B]">
              jyothsna
            </h1>
            <p className="text-[13px] font-sans text-[#6B5B51]">
              product designer
            </p>
            <p className="pt-1.5 text-[15px] leading-[1.6] text-[#3F332B]">
              researching, designing & building Human-AI interaction
              systems.
            </p>
            <div className="pt-1.5">
              <button
                type="button"
                data-cursor="link"
                onClick={() => {
                  setShowAbout((v) => !v);
                  setShowTrinkets(false);
                }}
                className="inline-flex items-center gap-1.5 text-[14px] text-[#7D6E64] hover:text-[#2A211B] transition-colors"
              >
                <span>{showAbout ? "less about me" : "more about me"}</span>
                <span aria-hidden="true">{showAbout ? "↑" : "→"}</span>
              </button>
            </div>

            {showAbout && (
              <p className="pt-2 border-t border-[#543A29]/15 text-[13px] font-sans leading-relaxed text-[#5C4E45]">
                focused on 0→1 AI workflows, spatial canvases, and
                non-destructive editing primitives.
              </p>
            )}
          </div>

          <nav
            aria-label="Selected works"
            className="flex flex-col items-end pr-2 sm:pr-6 space-y-2"
          >
            {PROJECTS.map((project) => {
              const isActive = project.id === activeId;
              return (
                <button
                  key={project.id}
                  ref={(el) => {
                    itemRefs.current[project.id] = el;
                  }}
                  type="button"
                  data-cursor="link"
                  onMouseEnter={() => scheduleSelect(project.id)}
                  onFocus={() => setActiveId(project.id)}
                  onClick={() => {
                    setActiveId(project.id);
                    setOpenedProjectId(project.id);
                  }}
                  className={`text-right text-[15px] transition-colors duration-150 ${
                    isActive
                      ? "text-[#2A211B] font-medium"
                      : "text-[#7D6E64] hover:text-[#2A211B]"
                  }`}
                >
                  {project.title}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Footer Left */}
        <footer className="space-y-2 text-[13.5px] text-[#7D6E64]">
          <p className="text-[12.5px] font-sans text-[#6B5B51]">
            open to full-time & contract
          </p>
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <a
                href="https://github.com/jyxnazx-hue"
                target="_blank"
                rel="noreferrer"
                className="link-subtle hover:text-[#2A211B]"
              >
                github
              </a>
              <span className="text-[#CFC6BC]">·</span>
              <a
                href="https://x.com"
                target="_blank"
                rel="noreferrer"
                className="link-subtle hover:text-[#2A211B]"
              >
                x
              </a>
              <span className="text-[#CFC6BC]">·</span>
              <button
                type="button"
                data-cursor="link"
                onClick={handleCopyEmail}
                className="link-subtle hover:text-[#2A211B]"
              >
                {copiedEmail ? "copied" : "email"}
              </button>
            </div>
            <span className="text-[12.5px] italic text-[#96887D]">
              updated dec
            </span>
          </div>
        </footer>
      </aside>

      {/* RIGHT STAGE */}
      <main className="relative z-20 flex-1 min-h-[65vh] lg:min-h-screen flex flex-col justify-between px-6 py-8 md:px-14 md:py-10">
        <div className="h-4" />

        {openedProject ? (
          <div className="w-full max-w-[580px] mx-auto border border-[#543A29]/20 bg-[#FAF8F4] p-7 md:p-9 space-y-5 font-sans">
            <div className="flex items-center justify-between text-[12.5px] text-[#6B5B51]">
              <span className="font-serif italic text-[14px]">
                {openedProject.title}
              </span>
              <button
                type="button"
                data-cursor="link"
                onClick={() => setOpenedProjectId(null)}
                className="link-subtle text-[#2A211B]"
              >
                ← back to cover
              </button>
            </div>

            <div className="space-y-1">
              <h2 className="text-[18px] font-medium text-[#2A211B]">
                {openedProject.title}
              </h2>
              <p className="text-[13.5px] text-[#5C4E45]">
                {openedProject.subtitle}
              </p>
            </div>

            <div className="w-full aspect-[16/10] border border-[#543A29]/18 bg-[#EFECE5]" />

            <p className="text-[13px] leading-relaxed text-[#7D6E64]">
              {openedProject.info}
            </p>
          </div>
        ) : (
          <div className="w-full max-w-[560px] mx-auto flex flex-col">
            {/* Motion Cover Placeholder */}
            <div
              ref={frameRef}
              onClick={() => setOpenedProjectId(activeProject.id)}
              className="group relative w-full aspect-[16/10] border border-[#543A29]/22 bg-[#EFECE5] cursor-pointer transition-colors duration-200 hover:border-[#543A29]/45"
            >
              <span className="absolute top-3 left-3.5 text-[11px] font-sans tracking-wider text-[#6B5B51]/80">
                motion cover {activeIndexNumber}
              </span>
            </div>

            {/* Metadata directly below cover */}
            <div className="mt-4 space-y-1 font-sans">
              <h2 className="font-serif text-[16px] text-[#2A211B]">
                {activeProject.title}
              </h2>
              <p className="text-[13.5px] text-[#5C4E45]">
                {activeProject.subtitle}
              </p>
              <p className="text-[12.5px] text-[#85776C]">
                {activeProject.info}
              </p>
            </div>
          </div>
        )}

        {/* Footer Right */}
        <div className="flex justify-end text-[12.5px] italic text-[#96887D] pt-8">
          <span>vellum & umber</span>
        </div>
      </main>
    </div>
  );
}
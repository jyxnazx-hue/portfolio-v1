import React, { useEffect, useRef, useState } from "react";
import { PROJECTS, ProjectItem } from "../projects";
import { LeafMark } from "./LeafMark";

export function SplitIndexView() {
  const [activeId, setActiveId] = useState<string>(PROJECTS[0].id);
  const [leftWidth, setLeftWidth] = useState<number>(43);
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const [showAbout, setShowAbout] = useState<boolean>(false);
  const [showTrinkets, setShowTrinkets] = useState<boolean>(false);
  const [copiedEmail, setCopiedEmail] = useState<boolean>(false);

  const containerRef = useRef<HTMLDivElement>(null);
  const rightPaneRef = useRef<HTMLElement>(null);
  const cardRefs = useRef<Record<string, HTMLDivElement | null>>({});
  const isProgrammaticScroll = useRef<boolean>(false);
  const scrollLockTimer = useRef<number | null>(null);

  const scrollProjectIntoView = (id: string) => {
    setActiveId(id);
    const targetCard = cardRefs.current[id];
    const pane = rightPaneRef.current;
    if (!targetCard || !pane) return;

    isProgrammaticScroll.current = true;
    if (scrollLockTimer.current) {
      window.clearTimeout(scrollLockTimer.current);
    }

    targetCard.scrollIntoView({
      behavior: "smooth",
      block: "center",
    });

    scrollLockTimer.current = window.setTimeout(() => {
      isProgrammaticScroll.current = false;
    }, 650);
  };

  // Keyboard navigation (ArrowUp / ArrowDown)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== "ArrowDown" && e.key !== "ArrowUp") return;
      const idx = PROJECTS.findIndex((p) => p.id === activeId);
      if (idx === -1) return;

      e.preventDefault();
      if (e.key === "ArrowDown") {
        const next = (idx + 1) % PROJECTS.length;
        scrollProjectIntoView(PROJECTS[next].id);
      } else {
        const prev = (idx - 1 + PROJECTS.length) % PROJECTS.length;
        scrollProjectIntoView(PROJECTS[prev].id);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeId]);

  // Sync active project when manually scrolling the right pane
  useEffect(() => {
    const pane = rightPaneRef.current;
    if (!pane) return;

    const handleScroll = () => {
      if (isProgrammaticScroll.current) return;

      const paneRect = pane.getBoundingClientRect();
      const paneCenter = paneRect.top + paneRect.height * 0.42;

      let closestId = PROJECTS[0].id;
      let closestDist = Infinity;

      for (const project of PROJECTS) {
        const el = cardRefs.current[project.id];
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        const cardCenter = rect.top + rect.height / 2;
        const dist = Math.abs(cardCenter - paneCenter);
        if (dist < closestDist) {
          closestDist = dist;
          closestId = project.id;
        }
      }

      setActiveId(closestId);
    };

    pane.addEventListener("scroll", handleScroll, { passive: true });
    return () => pane.removeEventListener("scroll", handleScroll);
  }, []);

  // Draggable vertical divider
  useEffect(() => {
    if (!isDragging) return;

    const onMouseMove = (e: MouseEvent) => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const pct = ((e.clientX - rect.left) / rect.width) * 100;
      setLeftWidth(Math.min(52, Math.max(36, pct)));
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
      className="min-h-screen lg:h-screen lg:overflow-hidden w-full bg-[#FAF9F7] text-[#1C1917] font-serif antialiased flex flex-col lg:flex-row selection:bg-[#6E4A34]/15"
    >
      {/* LEFT PANE: Identity, Snug Right-Aligned Project Index, Meta */}
      <aside
        style={{ "--left-w": `${leftWidth}%` } as React.CSSProperties}
        className="w-full lg:w-[var(--left-w)] lg:h-full flex flex-col justify-between px-7 py-8 md:px-11 md:py-10 shrink-0"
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

        {/* Middle Row: Bio on Left + Project Titles Snug Against Divider on Right */}
        <div className="my-12 lg:my-0 grid grid-cols-1 sm:grid-cols-12 gap-6 items-start">
          {/* Left Bio Block */}
          <div className="sm:col-span-6 space-y-3 pr-3">
            <h1 className="text-[18px] font-medium tracking-tight text-[#1C1917]">
              Jyothsna
            </h1>
            <p className="text-[15px] leading-[1.6] text-[#44403C]">
              Product Designer who likes to work on frontier AI systems and
              build at the intersection of design and engineering.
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
              <div className="pt-2 border-t border-[#6E4A34]/15 text-[14px] leading-relaxed text-[#57534E] space-y-2 animate-stage-enter">
                <p>
                  Designing and coding 0→1 Human-AI workflows, spatial canvases,
                  and non-destructive editing primitives from first principles.
                </p>
                <p className="text-[13px] text-[#78716C] italic">
                  hover or use ↑ / ↓ keys to step through works.
                </p>
              </div>
            )}
          </div>

          {/* Right Project List Snug Right Up Next to Divider */}
          <nav
            aria-label="Selected works"
            className="sm:col-span-6 flex flex-col items-start sm:items-end sm:pr-3 space-y-2"
          >
            {PROJECTS.map((project) => {
              const isActive = project.id === activeId;
              return (
                <button
                  key={project.id}
                  type="button"
                  data-cursor="link"
                  onMouseEnter={() => scrollProjectIntoView(project.id)}
                  onClick={() => scrollProjectIntoView(project.id)}
                  className={`group flex items-center gap-2.5 text-right text-[15px] transition-colors duration-200 ${
                    isActive
                      ? "text-[#1C1917] font-medium"
                      : "text-[#78716C] hover:text-[#292524]"
                  }`}
                >
                  <span>{project.title}</span>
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

      {/* RIGHT PANE: Scrollable Stack of Project Placeholders + Details */}
      <section
        ref={rightPaneRef}
        aria-label="Project previews"
        className="flex-1 lg:h-full lg:overflow-y-auto scroll-smooth px-6 py-12 md:px-14 space-y-24"
      >
        {PROJECTS.map((project: ProjectItem) => {
          const isActive = project.id === activeId;
          return (
            <article
              key={project.id}
              ref={(el) => {
                cardRefs.current[project.id] = el;
              }}
              className="min-h-[76vh] flex flex-col items-center justify-center"
            >
              <div
                className={`w-full max-w-[600px] flex flex-col items-center transition-opacity duration-300 ${
                  isActive ? "opacity-100" : "opacity-80"
                }`}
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
                    {project.title}
                  </h2>
                  <p className="text-[14px] text-[#57534E]">
                    {project.subtitle}
                  </p>
                  <p className="text-[13px] text-[#8C7F76] leading-relaxed">
                    {project.info}
                  </p>
                </div>
              </div>
            </article>
          );
        })}
      </section>
    </div>
  );
}
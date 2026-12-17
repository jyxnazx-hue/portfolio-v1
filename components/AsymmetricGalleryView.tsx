import React, { useState } from "react";
import { PROJECTS, ProjectItem } from "../projects";
import { LeafMark } from "./LeafMark";

interface AsymmetricGalleryViewProps {
  onSwitchLayout: () => void;
}

export function AsymmetricGalleryView({
  onSwitchLayout,
}: AsymmetricGalleryViewProps) {
  const [activeId, setActiveId] = useState<string>(PROJECTS[0].id);
  const [openedProjectId, setOpenedProjectId] = useState<string | null>(null);
  const [showAbout, setShowAbout] = useState<boolean>(false);
  const [showTrinkets, setShowTrinkets] = useState<boolean>(false);
  const [copiedEmail, setCopiedEmail] = useState<boolean>(false);

  const openedProject: ProjectItem | null = openedProjectId
    ? PROJECTS.find((p) => p.id === openedProjectId) || null
    : null;

  const handleCopyEmail = () => {
    navigator.clipboard?.writeText("hello@jyothsna.xyz");
    setCopiedEmail(true);
    window.setTimeout(() => setCopiedEmail(false), 1800);
  };

  const renderPlaceholderFrame = (project: ProjectItem) => (
    <button
      type="button"
      data-cursor="link"
      onMouseEnter={() => setActiveId(project.id)}
      onClick={() => {
        setActiveId(project.id);
        setOpenedProjectId(project.id);
      }}
      className="group relative block w-full aspect-[16/10] rounded-[3px] border border-[#6E4A34]/16 bg-[#F3F1ED] text-left transition-colors duration-200 hover:border-[#5C4033]/35"
    >
      <span
        aria-hidden="true"
        className="absolute top-2.5 left-3 text-[11px] text-[#6E4A34]/40 transition-colors group-hover:text-[#5C4033]/75"
      >
        ⌜
      </span>
      <span
        aria-hidden="true"
        className="absolute top-2.5 right-3 text-[11px] text-[#6E4A34]/40 transition-colors group-hover:text-[#5C4033]/75"
      >
        ⌝
      </span>
      <span
        aria-hidden="true"
        className="absolute bottom-2.5 left-3 text-[11px] text-[#6E4A34]/40 transition-colors group-hover:text-[#5C4033]/75"
      >
        ⌞
      </span>
      <span
        aria-hidden="true"
        className="absolute bottom-2.5 right-3 text-[11px] text-[#6E4A34]/40 transition-colors group-hover:text-[#5C4033]/75"
      >
        ⌟
      </span>
    </button>
  );

  const renderCaption = (project: ProjectItem) => (
    <div className="mt-3.5 space-y-1 font-sans">
      <button
        type="button"
        data-cursor="link"
        onClick={() => {
          setActiveId(project.id);
          setOpenedProjectId(project.id);
        }}
        className="font-serif text-[15.5px] font-medium text-[#1C1917] hover:text-[#4E342E] transition-colors"
      >
        {project.title}
      </button>
      <p className="text-[13.5px] text-[#57534E] leading-snug">
        {project.subtitle}
      </p>
      <p className="text-[12.5px] text-[#8C7F76] leading-relaxed">
        {project.info}
      </p>
    </div>
  );

  // Group into asymmetric rows: full lead, paired rows, full feature rows
  const byId = Object.fromEntries(PROJECTS.map((p) => [p.id, p]));

  return (
    <div className="min-h-screen w-full bg-[#FAF9F7] text-[#1C1917] font-serif antialiased flex flex-col lg:flex-row selection:bg-[#6E4A34]/15">
      {/* STICKY LEFT RAIL */}
      <aside className="w-full lg:w-[36%] lg:sticky lg:top-0 lg:h-screen flex flex-col justify-between px-7 py-8 md:px-10 md:py-10 shrink-0 lg:border-r lg:border-[#6E4A34]/14">
        {/* Top Row: Mark + Trinkets & Layout Switch */}
        <header className="flex items-center justify-between">
          <div className="-ml-2">
            <LeafMark />
          </div>
          <div className="flex items-center gap-4 text-[13.5px] text-[#6E655F]">
            <button
              type="button"
              data-cursor="link"
              onClick={onSwitchLayout}
              className="hover:text-[#3E2723] transition-colors italic"
            >
              split view
            </button>
            <button
              type="button"
              data-cursor="link"
              onClick={() => {
                setShowTrinkets((v) => !v);
                setShowAbout(false);
              }}
              className="hover:text-[#3E2723] transition-colors"
            >
              {showTrinkets ? "close trinkets ×" : "trinkets"}
            </button>
          </div>
        </header>

        {/* Optional Trinkets Drawer */}
        {showTrinkets && (
          <div className="my-5 rounded-md border border-[#6E4A34]/15 bg-[#F5F2EC]/70 p-4 text-[14px] leading-relaxed text-[#57534E] space-y-2">
            <div className="flex items-center justify-between text-[12px] text-[#78716C]">
              <span>coded curiosities & micro-studies</span>
              <span>01 — 03</span>
            </div>
            <ul className="space-y-1.5 text-[13.5px] text-[#292524]">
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

        {/* Middle Row: Identity + Quick Index */}
        <div className="my-10 lg:my-0 space-y-8">
          <div className="space-y-3 max-w-sm">
            <h1 className="text-[18px] font-medium tracking-tight text-[#1C1917]">
              jyothsna
            </h1>
            <p className="text-[15px] leading-[1.65] text-[#44403C]">
              designing and building Human-AI interaction systems and
              interactive software.
            </p>
            <div className="pt-0.5">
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
              <div className="pt-2.5 border-t border-[#6E4A34]/15 text-[13.5px] leading-relaxed text-[#57534E] space-y-1.5">
                <p>
                  product designer and coded-prototype builder working on
                  Human-AI workflows, spatial canvases, and non-destructive
                  editing tools.
                </p>
                <p className="text-[12.5px] text-[#78716C] italic">
                  click any plate or title to inspect notes.
                </p>
              </div>
            )}
          </div>

          <nav
            aria-label="Selected works"
            className="flex flex-col items-start space-y-1.5"
          >
            {PROJECTS.map((project) => {
              const isActive = project.id === activeId;
              return (
                <button
                  key={project.id}
                  type="button"
                  data-cursor="link"
                  onMouseEnter={() => setActiveId(project.id)}
                  onClick={() => {
                    setActiveId(project.id);
                    setOpenedProjectId(project.id);
                  }}
                  className={`group flex items-center gap-2 text-left text-[14.5px] transition-colors duration-150 ${
                    isActive
                      ? "text-[#1C1917] font-medium"
                      : "text-[#78716C] hover:text-[#292524]"
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`h-[5px] w-[5px] rounded-full bg-[#6E4A34] transition-all duration-150 ${
                      isActive
                        ? "opacity-85 scale-100"
                        : "opacity-0 scale-50 group-hover:opacity-45 group-hover:scale-90"
                    }`}
                  />
                  <span>{project.title}</span>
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

      {/* RIGHT ASYMMETRIC GALLERY COLUMN */}
      <main className="flex-1 px-6 py-10 md:px-12 md:py-12">
        {openedProject ? (
          <div className="max-w-3xl mx-auto rounded-[3px] border border-[#6E4A34]/16 bg-[#FAF9F7] p-7 md:p-9 space-y-5 font-sans">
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
                ← back to gallery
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
          <div className="max-w-4xl mx-auto space-y-16">
            {/* Lead Full-Width Plate: artrealm */}
            <article className="w-full">
              {renderPlaceholderFrame(byId["artrealm"])}
              {renderCaption(byId["artrealm"])}
            </article>

            {/* Asymmetric Pair 1: ai design thesis (wider) + fictionflow */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
              <article className="md:col-span-7">
                {renderPlaceholderFrame(byId["ai-design-thesis"])}
                {renderCaption(byId["ai-design-thesis"])}
              </article>
              <article className="md:col-span-5 md:mt-10">
                {renderPlaceholderFrame(byId["fictionflow"])}
                {renderCaption(byId["fictionflow"])}
              </article>
            </div>

            {/* Asymmetric Pair 2: semantic locks + analog app (staggered) */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
              <article className="md:col-span-5">
                {renderPlaceholderFrame(byId["semantic-locks"])}
                {renderCaption(byId["semantic-locks"])}
              </article>
              <article className="md:col-span-7 md:mt-8">
                {renderPlaceholderFrame(byId["analog-app"])}
                {renderCaption(byId["analog-app"])}
              </article>
            </div>

            {/* Closing Plates: design experiments & software systems */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
              <article>
                {renderPlaceholderFrame(byId["design-experiments"])}
                {renderCaption(byId["design-experiments"])}
              </article>
              <article className="md:mt-6">
                {renderPlaceholderFrame(byId["software-systems"])}
                {renderCaption(byId["software-systems"])}
              </article>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
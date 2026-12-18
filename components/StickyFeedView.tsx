import React, { useEffect, useState } from "react";
import { PROJECTS, ProjectItem } from "../projects";

export function StickyFeedView() {
  const [activeId, setActiveId] = useState<string>(PROJECTS[0].id);
  const [openedProjectId, setOpenedProjectId] = useState<string | null>(null);
  const [copiedEmail, setCopiedEmail] = useState<boolean>(false);

  const openedProject: ProjectItem | null = openedProjectId
    ? PROJECTS.find((p) => p.id === openedProjectId) || null
    : null;

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && openedProjectId) {
        setOpenedProjectId(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [openedProjectId]);

  const jumpToPlate = (id: string) => {
    setActiveId(id);
    if (openedProjectId) {
      setOpenedProjectId(id);
      return;
    }
    const target = document.getElementById(`plate-${id}`);
    if (target) {
      target.scrollIntoView({ behavior: "auto", block: "start" });
    }
  };

  const handleCopyEmail = () => {
    navigator.clipboard?.writeText("hello@jyothsna.xyz");
    setCopiedEmail(true);
    window.setTimeout(() => setCopiedEmail(false), 1800);
  };

  return (
    <div className="min-h-screen w-full bg-[#F7F4EE] text-[#2A211B] font-serif antialiased flex flex-col lg:flex-row">
      {/* LEFT STICKY RAIL (No vertical divider) */}
      <aside className="w-full lg:w-[34%] lg:sticky lg:top-0 lg:h-screen flex flex-col justify-between px-7 py-9 md:px-11 md:py-11 shrink-0">
        {/* Top identity + availability */}
        <div className="space-y-4">
          <div className="space-y-1">
            <h1 className="text-[19px] tracking-tight text-[#2A211B]">
              jyothsna
            </h1>
            <p className="text-[13px] font-sans text-[#6B5B51]">
              product designer
            </p>
          </div>

          <p className="text-[15px] leading-[1.65] text-[#3F332B] max-w-xs">
            designing and building Human-AI interaction systems and
            interactive software.
          </p>

          <p className="text-[12.5px] font-sans text-[#7D6E64]">
            open to full-time roles & contract
          </p>
        </div>

        {/* Integrated project index */}
        <nav
          aria-label="Selected works"
          className="my-10 lg:my-0 flex flex-col items-start space-y-2"
        >
          {PROJECTS.map((project) => {
            const isActive = project.id === activeId;
            return (
              <button
                key={project.id}
                type="button"
                onMouseEnter={() => setActiveId(project.id)}
                onClick={() => jumpToPlate(project.id)}
                className={`text-left text-[15px] transition-colors duration-150 ${
                  isActive
                    ? "text-[#2A211B] underline decoration-[#543A29]/50 underline-offset-4"
                    : "text-[#7D6E64] hover:text-[#2A211B]"
                }`}
              >
                {project.title}
              </button>
            );
          })}
        </nav>

        {/* Quiet poetic footer */}
        <footer className="space-y-2 text-[13px] text-[#7D6E64]">
          <div className="flex items-center gap-3">
            <a
              href="https://github.com/jyxnazx-hue"
              target="_blank"
              rel="noreferrer"
              className="link-subtle hover:text-[#2A211B] transition-colors"
            >
              github
            </a>
            <span className="text-[#CFC6BC]">·</span>
            <a
              href="https://x.com"
              target="_blank"
              rel="noreferrer"
              className="link-subtle hover:text-[#2A211B] transition-colors"
            >
              x
            </a>
            <span className="text-[#CFC6BC]">·</span>
            <button
              type="button"
              onClick={handleCopyEmail}
              className="link-subtle hover:text-[#2A211B] transition-colors"
            >
              {copiedEmail ? "copied" : "email"}
            </button>
          </div>
          <div className="flex items-center justify-between text-[12px] text-[#96887D] italic">
            <span>updated dec 2026</span>
            <span>vellum & umber</span>
          </div>
        </footer>
      </aside>

      {/* RIGHT STACKED FEED */}
      <main className="flex-1 px-6 py-10 md:px-14 md:py-12">
        {openedProject ? (
          <div className="max-w-3xl mx-auto border border-[#543A29]/18 bg-[#FAF8F4] p-7 md:p-9 space-y-5 font-sans">
            <div className="flex items-center justify-between text-[12.5px] text-[#6B5B51]">
              <span className="font-serif italic text-[14px]">
                {openedProject.title}
              </span>
              <button
                type="button"
                onClick={() => setOpenedProjectId(null)}
                className="link-subtle text-[#3F332B] hover:text-[#2A211B]"
              >
                ← back to feed
              </button>
            </div>

            <div className="space-y-1">
              <h2 className="text-[18px] font-medium text-[#2A211B]">
                {openedProject.title}
              </h2>
              <p className="text-[14px] text-[#5C4E45]">
                {openedProject.subtitle}
              </p>
            </div>

            {/* Clean untouched cover placeholder */}
            <div className="w-full aspect-[16/10] border border-[#543A29]/16 bg-[#EFECE5]" />

            <p className="text-[13.5px] leading-relaxed text-[#6B5B51]">
              {openedProject.info}
            </p>
          </div>
        ) : (
          <div className="max-w-3xl mx-auto space-y-14">
            {PROJECTS.map((project) => (
              <article
                key={project.id}
                id={`plate-${project.id}`}
                onMouseEnter={() => setActiveId(project.id)}
                onClick={() => {
                  setActiveId(project.id);
                  setOpenedProjectId(project.id);
                }}
                className="group cursor-pointer scroll-mt-10"
              >
                {/* Clean untouched cover placeholder */}
                <div className="w-full aspect-[16/10] border border-[#543A29]/16 bg-[#EFECE5] transition-colors duration-200 group-hover:border-[#543A29]/38" />

                <div className="mt-3.5 space-y-1 font-sans">
                  <h2 className="font-serif text-[16px] text-[#2A211B]">
                    {project.title}
                  </h2>
                  <p className="text-[13.5px] text-[#5C4E45] leading-snug">
                    {project.subtitle}
                  </p>
                  <p className="text-[12.5px] text-[#85776C] leading-relaxed">
                    {project.info}
                  </p>
                </div>
              </article>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
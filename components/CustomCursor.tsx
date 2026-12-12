import { useEffect, useRef, useState } from "react";

export function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [mode, setMode] = useState<"default" | "text" | "link">("default");
  const [linkGlyph, setLinkGlyph] = useState<"↗" | "@">("↗");
  const [textHeight, setTextHeight] = useState<number>(24);

  useEffect(() => {
    if (window.matchMedia("(pointer: coarse)").matches) return;

    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let currentX = mouseX;
    let currentY = mouseY;
    let rafId: number;

    const onMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      if (!visible) setVisible(true);
    };

    const onMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const linkEl = target.closest(
        "a, button, [role='button'], [data-cursor='link']"
      ) as HTMLElement | null;
      const textEl = target.closest(
        "h1, p, [data-cursor='text']"
      ) as HTMLElement | null;

      if (linkEl) {
        const glyph = linkEl.dataset.glyph === "@" ? "@" : "↗";
        setLinkGlyph(glyph);
        setMode("link");
      } else if (textEl) {
        const styles = window.getComputedStyle(textEl);
        const parsedLineHeight = parseFloat(styles.lineHeight);
        const fallbackHeight = parseFloat(styles.fontSize) * 1.45;
        const baseHeight = parsedLineHeight || fallbackHeight || 22;
        setTextHeight(Math.round(baseHeight + 1.5));
        setMode("text");
      } else {
        setMode("default");
      }
    };

    const onMouseLeave = () => setVisible(false);

    const animate = () => {
      currentX += (mouseX - currentX) * 0.24;
      currentY += (mouseY - currentY) * 0.24;

      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate3d(${currentX}px, ${currentY}px, 0)`;
      }
      rafId = requestAnimationFrame(animate);
    };

    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("mouseover", onMouseOver);
    document.addEventListener("mouseleave", onMouseLeave);
    rafId = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mouseover", onMouseOver);
      document.removeEventListener("mouseleave", onMouseLeave);
      cancelAnimationFrame(rafId);
    };
  }, [visible]);

  return (
    <div
      ref={cursorRef}
      aria-hidden="true"
      style={{
        marginLeft: mode === "text" ? "-0.75px" : "-6px",
        marginTop:
          mode === "text" ? `-${Math.round(textHeight / 2)}px` : "-6px",
      }}
      className={`pointer-events-none fixed top-0 left-0 z-50 transition-[margin,opacity] duration-150 ease-out hidden md:flex items-center ${
        visible ? "opacity-100" : "opacity-0"
      }`}
    >
      {mode === "text" && (
        <span
          style={{ height: `${textHeight}px` }}
          className="block w-[1.5px] rounded-full bg-[#6E4A34]/75 transition-[height] duration-150 ease-out"
        />
      )}

      {mode === "link" && (
        <span className="inline-flex items-center gap-1.5">
          <span className="block h-2 w-2 rounded-full bg-[#4E342E]" />
          <span className="font-mono text-[10px] font-medium leading-none text-[#5C4033]">
            {linkGlyph}
          </span>
        </span>
      )}

      {mode === "default" && (
        <span className="block h-3 w-3 rounded-full bg-[#4E342E]/75" />
      )}
    </div>
  );
}
import { useEffect, useRef, useState } from "react";

export function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [mode, setMode] = useState<"default" | "text" | "link">("default");
  const [textHeight, setTextHeight] = useState<number>(22);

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
      const linkEl = target.closest("a, button, [role='button'], [data-cursor='link']");
      const textEl = target.closest("h1, p, span, [data-cursor='text']") as HTMLElement | null;

      if (linkEl) {
        setMode("link");
      } else if (textEl) {
        const styles = window.getComputedStyle(textEl);
        const parsedLineHeight = parseFloat(styles.lineHeight);
        const fallbackHeight = parseFloat(styles.fontSize) * 1.45;
        setTextHeight(Math.round(parsedLineHeight || fallbackHeight || 22));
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

  const dynamicStyle =
    mode === "text"
      ? {
          width: "1.5px",
          height: `${textHeight}px`,
          marginLeft: "-0.75px",
          marginTop: `-${Math.round(textHeight / 2)}px`,
        }
      : mode === "link"
        ? {
            width: "28px",
            height: "28px",
            marginLeft: "-14px",
            marginTop: "-14px",
          }
        : {
            width: "14px",
            height: "14px",
            marginLeft: "-7px",
            marginTop: "-7px",
          };

  const stateClass =
    mode === "link"
      ? "border-[1.25px] border-neutral-900/80 bg-neutral-900/[0.04]"
      : "border-0 bg-neutral-900/85";

  return (
    <div
      ref={cursorRef}
      aria-hidden="true"
      style={dynamicStyle}
      className={`pointer-events-none fixed top-0 left-0 z-50 rounded-full transition-[width,height,margin,background-color,border-color,opacity] duration-150 ease-out hidden md:block ${stateClass} ${
        visible ? "opacity-100" : "opacity-0"
      }`}
    />
  );
}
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
    let targetLockY: number | null = null;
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
        const rect = linkEl.getBoundingClientRect();
        targetLockY = rect.bottom + 3;
        setMode("link");
      } else if (textEl) {
        targetLockY = null;
        const styles = window.getComputedStyle(textEl);
        const parsedLineHeight = parseFloat(styles.lineHeight);
        const fallbackHeight = parseFloat(styles.fontSize) * 1.45;
        setTextHeight(Math.round(parsedLineHeight || fallbackHeight || 22));
        setMode("text");
      } else {
        targetLockY = null;
        setMode("default");
      }
    };

    const onMouseLeave = () => setVisible(false);

    const animate = () => {
      const goalY = targetLockY !== null ? targetLockY : mouseY;
      currentX += (mouseX - currentX) * 0.24;
      currentY += (goalY - currentY) * 0.24;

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
          width: "3px",
          height: `${textHeight}px`,
          marginLeft: "-1.5px",
          marginTop: `-${Math.round(textHeight / 2)}px`,
          backgroundColor: "rgba(110, 74, 52, 0.36)",
        }
      : mode === "link"
        ? {
            width: "5px",
            height: "5px",
            marginLeft: "-2.5px",
            marginTop: "-2.5px",
            backgroundColor: "rgba(62, 39, 35, 0.9)",
          }
        : {
            width: "13px",
            height: "13px",
            marginLeft: "-6.5px",
            marginTop: "-6.5px",
            backgroundColor: "rgba(78, 52, 46, 0.72)",
          };

  return (
    <div
      ref={cursorRef}
      aria-hidden="true"
      style={dynamicStyle}
      className={`pointer-events-none fixed top-0 left-0 z-50 rounded-full transition-[width,height,margin,background-color,opacity] duration-150 ease-out hidden md:block ${
        visible ? "opacity-100" : "opacity-0"
      }`}
    />
  );
}
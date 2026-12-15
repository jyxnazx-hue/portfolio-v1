import { useEffect, useRef, useState } from "react";

export function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [mode, setMode] = useState<"default" | "text" | "link">("default");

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
      const linkEl = target.closest("a, button, [data-cursor='link']");
      const textEl = target.closest("h1, p, [data-cursor='text']");

      if (linkEl) {
        setMode("link");
      } else if (textEl) {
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

  const shapeStyle =
    mode === "text"
      ? {
          width: "1.5px",
          height: "20px",
          marginLeft: "-0.75px",
          marginTop: "-10px",
          backgroundColor: "rgba(78, 52, 46, 0.85)",
        }
      : mode === "link"
        ? {
            width: "5px",
            height: "5px",
            marginLeft: "-2.5px",
            marginTop: "-2.5px",
            backgroundColor: "rgba(78, 52, 46, 0.9)",
          }
        : {
            width: "11px",
            height: "11px",
            marginLeft: "-5.5px",
            marginTop: "-5.5px",
            backgroundColor: "rgba(78, 52, 46, 0.76)",
          };

  return (
    <div
      ref={cursorRef}
      aria-hidden="true"
      style={shapeStyle}
      className={`pointer-events-none fixed top-0 left-0 z-50 rounded-full transition-[width,height,margin,background-color,opacity] duration-150 ease-out hidden md:block ${
        visible ? "opacity-100" : "opacity-0"
      }`}
    />
  );
}
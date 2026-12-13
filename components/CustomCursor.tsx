import { useEffect, useRef, useState } from "react";

export function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [onText, setOnText] = useState(false);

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
      const textEl = target.closest("h1, p, [data-cursor='text']");
      setOnText(Boolean(textEl));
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
      className={`pointer-events-none fixed top-0 left-0 z-50 -ml-3.5 -mt-3.5 h-7 w-7 rounded-full flex items-center justify-center transition-opacity duration-150 hidden md:flex ${
        visible ? "opacity-100" : "opacity-0"
      }`}
    >
      {/* Soft brown aura when gliding over selectable text */}
      <span
        className={`absolute inset-0 rounded-full bg-[#6E4A34]/14 transition-transform duration-200 ease-out ${
          onText ? "scale-100" : "scale-0"
        }`}
      />
      {/* Core espresso dot */}
      <span className="relative block h-2.5 w-2.5 rounded-full bg-[#4E342E]/80" />
    </div>
  );
}
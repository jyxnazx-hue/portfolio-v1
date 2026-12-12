import { useEffect, useRef } from "react";

const CHARS = ["·", "·", ":", "+", "◦", "·"];

export function AsciiBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);
    let mouseX = -1000;
    let mouseY = -1000;
    let time = 0;
    let rafId: number;

    const spacing = 26;

    const onResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    const onMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    };

    window.addEventListener("resize", onResize);
    window.addEventListener("mousemove", onMouseMove);

    const render = () => {
      time += 0.015;
      ctx.clearRect(0, 0, width, height);
      ctx.font = "11px ui-monospace, SFMono-Regular, Menlo, monospace";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";

      const cols = Math.ceil(width / spacing);
      const rows = Math.ceil(height / spacing);

      for (let row = 0; row < rows; row++) {
        for (let col = 0; col < cols; col++) {
          const x = col * spacing + spacing / 2;
          const y = row * spacing + spacing / 2;

          const dx = x - mouseX;
          const dy = y - mouseY;
          const dist = Math.hypot(dx, dy);

          const wave = Math.sin(col * 0.18 + row * 0.18 + time);
          const influence = Math.max(0, 1 - dist / 160);

          const index = Math.min(
            CHARS.length - 1,
            Math.floor(((wave + 1) / 2) * 2 + influence * 4)
          );

          const alpha = 0.09 + influence * 0.28;
          ctx.fillStyle = `rgba(23, 23, 23, ${alpha.toFixed(3)})`;
          ctx.fillText(CHARS[index], x, y);
        }
      }

      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);

    return () => {
      window.removeEventListener("resize", onResize);
      window.removeEventListener("mousemove", onMouseMove);
      cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0"
    />
  );
}
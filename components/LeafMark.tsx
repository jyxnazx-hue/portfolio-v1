export function LeafMark() {
  return (
    <div className="group inline-flex items-center justify-center p-2">
      <svg
        width="36"
        height="24"
        viewBox="0 0 38 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-label="Orbital Venn mark"
        className="text-[#4E342E]"
      >
        {/* Left orbit circle */}
        <circle
          cx="15.5"
          cy="12"
          r="7.25"
          stroke="currentColor"
          strokeWidth="1.15"
          className="transition-transform duration-500 ease-out group-hover:translate-x-[1.5px]"
        />
        {/* Right orbit circle */}
        <circle
          cx="22.5"
          cy="12"
          r="7.25"
          stroke="currentColor"
          strokeWidth="1.15"
          fill="rgba(110, 74, 52, 0.08)"
          className="transition-transform duration-500 ease-out group-hover:-translate-x-[1.5px]"
        />
      </svg>
    </div>
  );
}
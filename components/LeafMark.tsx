export function LeafMark() {
  return (
    <div className="group inline-flex items-center justify-center p-2">
      <svg
        width="26"
        height="34"
        viewBox="0 0 28 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-label="Hanging star mark"
        style={{ transformOrigin: "14px 2px" }}
        className="text-[#4E342E] transition-transform duration-700 ease-out group-hover:rotate-[8deg]"
      >
        {/* Top anchor & fine hanging thread */}
        <circle cx="14" cy="3" r="1.15" fill="currentColor" />
        <line
          x1="14"
          y1="4.5"
          x2="14"
          y2="18.5"
          stroke="currentColor"
          strokeWidth="1.15"
          strokeLinecap="round"
        />
        {/* Delicate 4-point star / blossom at the end of the thread */}
        <path
          d="M14 19.5C14.4 22.4 15.8 23.8 18.7 24.2C15.8 24.6 14.4 26 14 28.9C13.6 26 12.2 24.6 9.3 24.2C12.2 23.8 13.6 22.4 14 19.5Z"
          stroke="currentColor"
          strokeWidth="1.15"
          strokeLinejoin="round"
        />
        {/* Tiny quiet dot below */}
        <circle
          cx="14"
          cy="32.2"
          r="0.9"
          fill="currentColor"
          className="opacity-70"
        />
      </svg>
    </div>
  );
}
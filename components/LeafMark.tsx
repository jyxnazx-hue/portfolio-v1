export function LeafMark() {
  return (
    <div className="group inline-flex items-center justify-center p-2">
      <svg
        width="26"
        height="26"
        viewBox="0 0 32 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-label="Poetic star flower mark"
        className="text-[#4E342E] transition-transform duration-700 ease-out group-hover:rotate-12"
      >
        <path
          d="M16 5C16.8 11.6 20.4 15.2 27 16C20.4 16.8 16.8 20.4 16 27C15.2 20.4 11.6 16.8 5 16C11.6 15.2 15.2 11.6 16 5Z"
          stroke="currentColor"
          strokeWidth="1.15"
          strokeLinejoin="round"
          fill="rgba(110, 74, 52, 0.06)"
        />
        <circle
          cx="16"
          cy="16"
          r="1.1"
          fill="currentColor"
          className="opacity-75"
        />
      </svg>
    </div>
  );
}
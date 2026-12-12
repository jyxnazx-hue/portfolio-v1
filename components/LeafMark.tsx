export function LeafMark() {
  return (
    <div className="group inline-flex items-center justify-center p-2">
      <svg
        width="28"
        height="28"
        viewBox="0 0 32 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-label="Botanical leaf mark"
        className="text-neutral-800 transition-transform duration-500 ease-out group-hover:rotate-6 group-hover:scale-105"
      >
        {/* Delicate curved stem */}
        <path
          d="M16 27C15.5 20.5 16.2 13.5 19.5 6.5"
          stroke="currentColor"
          strokeWidth="1.25"
          strokeLinecap="round"
        />
        {/* Upper right leaf */}
        <path
          d="M18.2 10.5C21.5 9.2 24.5 10.2 25.2 12.2C23.2 13.4 20.2 12.8 18.2 10.5Z"
          stroke="currentColor"
          strokeWidth="1.25"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Middle left leaf */}
        <path
          d="M16.4 15.2C12.8 13.6 9.4 14.5 8.5 16.8C10.8 18.2 14.1 17.5 16.4 15.2Z"
          stroke="currentColor"
          strokeWidth="1.25"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Lower right leaf */}
        <path
          d="M15.9 20.4C19.2 19.2 22.1 20.1 22.8 22.1C20.9 23.2 18.0 22.6 15.9 20.4Z"
          stroke="currentColor"
          strokeWidth="1.25"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
}
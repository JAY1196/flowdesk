export default function Logo({ className = '', showWordmark = true, size = 30 }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <svg
        width={size}
        height={size}
        viewBox="0 0 32 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect
          x="1"
          y="1"
          width="30"
          height="30"
          rx="8"
          fill="#adff02"
          stroke="#000000"
          strokeWidth="1.5"
        />
        <path d="M10 9.5H22V12.5H13.5V15H20V18H13.5V23H10V9.5Z" fill="#000000" />
      </svg>
      {showWordmark && (
        <span className="text-lg font-bold tracking-tight text-static-black">FlowDesk</span>
      )}
    </span>
  )
}

export default function SmileArc({ className = "", color = "#FF7A59" }) {
  return (
    <svg
      viewBox="0 0 200 20"
      className={className}
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <path
        d="M2 4 Q100 22 198 4"
        stroke={color}
        strokeWidth="3"
        fill="none"
        strokeLinecap="round"
      />
    </svg>
  );
}
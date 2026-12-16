export function Arrow({ dir = 'right' }: { dir?: 'right' | 'left' | 'up' }) {
  const rotate = dir === 'left' ? 180 : dir === 'up' ? -90 : 0;
  return (
    <svg
      className="arrow"
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      style={{ transform: `rotate(${rotate}deg)` }}
    >
      <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

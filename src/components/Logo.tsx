export function ToothMark({ size = 44, strokeWidth = 1.4 }: { size?: number; strokeWidth?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      stroke="#B38F5A"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M24 1.5v4M22 3.5h4" />
      <path d="M15 9c-5 0-8 4-8 9 0 5 2 8 3 13 1 5 2 12 5 12 3 0 3-8 9-8s6 8 9 8c3 0 4-7 5-12 1-5 3-8 3-13 0-5-3-9-8-9-4 0-6 2-9 2s-5-2-9-2z" />
      <path d="M24 33c-5-3-8-8-7-15 5 2 8 7 7 15z" />
      <path d="M24 33c5-3 8-8 7-15-5 2-8 7-7 15z" />
      <path d="M24 31c-2-4-2-9 0-13 2 4 2 9 0 13z" />
    </svg>
  );
}

export function Wordmark() {
  return (
    <span className="wordmark">
      <span className="wordmark-name">
        BIMBA
        <svg width="10" height="10" viewBox="0 0 24 24" fill="#2F3B2E" aria-hidden="true">
          <path d="M12 0l2.5 9.5L24 12l-9.5 2.5L12 24l-2.5-9.5L0 12l9.5-2.5z" />
        </svg>
      </span>
      <span className="wordmark-sub">DENTAL STUDIO</span>
    </span>
  );
}

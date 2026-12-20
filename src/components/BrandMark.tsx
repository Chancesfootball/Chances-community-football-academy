export function BrandMark({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 64 64"
      aria-hidden="true"
      focusable="false"
    >
      <rect width="64" height="64" rx="14" fill="#0c3b2e" />
      <circle cx="32" cy="32" r="18" fill="none" stroke="#e0b03a" strokeWidth="3" />
      <path
        d="M32 16.5 38.5 21l-2.4 7.6h-8.2L25.5 21 32 16.5Zm-11.2 9.2 5.2 3.8-2 7.4-7.2.2-2.3-7.2 6.3-4.2Zm22.4 0 6.3 4.2-2.3 7.2-7.2-.2-2-7.4 5.2-3.8ZM24.8 40.8l7.2.2 2.2 7.2-6.4 4.4-6.2-4.2 3.2-7.6Zm14.4 0 3.2 7.6-6.2 4.2-6.4-4.4 2.2-7.2 7.2-.2Z"
        fill="#f6f3ea"
      />
    </svg>
  );
}

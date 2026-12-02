interface IconProps {
  className?: string;
}

export function DiscordIcon({ className = 'h-5 w-5' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className}>
      <path
        d="M8.5 15.5c-2.8 0-4-1.35-4-3.2 0-3.3 1.6-6.8 1.6-6.8s1.5-.7 3-.85l.5 1c1-.2 2.6-.2 3.6 0l.5-1c1.5.15 3 .85 3 .85s1.6 3.5 1.6 6.8c0 1.85-1.2 3.2-4 3.2"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M6.5 15c0 1.5 1.2 3.5 1.2 3.5l1.6-1.4M17.5 15c0 1.5-1.2 3.5-1.2 3.5l-1.6-1.4M9 12.2c0 .6-.45 1-1 1s-1-.45-1-1 .45-1.1 1-1.1 1 .5 1 1.1ZM17 12.2c0 .6-.45 1-1 1s-1-.45-1-1 .45-1.1 1-1.1 1 .5 1 1.1Z"
        fill="currentColor"
      />
    </svg>
  );
}

export function KickIcon({ className = 'h-5 w-5' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className}>
      <path
        d="M4 4h4v4.5L11.5 5H16l-5 5.2L16.5 19H12l-4-6.5V19H4V4Z"
        fill="currentColor"
      />
    </svg>
  );
}

export function TiktokIcon({ className = 'h-5 w-5' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className}>
      <path
        d="M15 3c.4 2.2 1.9 3.8 4 4.1v3c-1.5 0-2.9-.4-4-1.2v6.1c0 3.3-2.7 5.5-5.6 5.5-3 0-5.4-2.4-5.4-5.5s2.4-5.5 5.4-5.5c.3 0 .6 0 .9.1v3.1a2.6 2.6 0 0 0-.9-.2c-1.4 0-2.5 1.1-2.5 2.5s1.1 2.5 2.5 2.5c1.5 0 2.7-1.2 2.7-2.7V3H15Z"
        stroke="currentColor"
        strokeWidth="0.4"
        fill="currentColor"
      />
    </svg>
  );
}

interface IconProps {
  className?: string;
}

export function WindowsIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M3 5.5L10.5 4.4V11.6H3V5.5ZM11.5 4.25L21 2.9V11.6H11.5V4.25ZM3 12.6H10.5V19.8L3 18.7V12.6ZM11.5 12.6H21V21.1L11.5 19.75V12.6Z" />
    </svg>
  );
}

export function AndroidIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M17.52 9.48l1.64-2.84a.5.5 0 1 0-.86-.5l-1.66 2.88a9.22 9.22 0 0 0-9.28 0L5.7 6.14a.5.5 0 1 0-.86.5l1.64 2.84A8.17 8.17 0 0 0 3 16h18a8.17 8.17 0 0 0-3.48-6.52ZM8.5 13.75a1 1 0 1 1 0-2 1 1 0 0 1 0 2Zm7 0a1 1 0 1 1 0-2 1 1 0 0 1 0 2Z" />
    </svg>
  );
}

export function AppleIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M16.36 12.7c-.02-2.1 1.72-3.12 1.8-3.17-.98-1.44-2.51-1.64-3.05-1.66-1.3-.13-2.54.76-3.2.76-.66 0-1.68-.74-2.77-.72-1.42.02-2.73.83-3.46 2.1-1.48 2.57-.38 6.37 1.06 8.45.7 1.02 1.54 2.16 2.64 2.12 1.06-.04 1.46-.68 2.74-.68 1.28 0 1.64.68 2.76.66 1.14-.02 1.86-1.04 2.56-2.06.8-1.18 1.14-2.32 1.16-2.38-.03-.01-2.22-.85-2.24-3.4ZM14.27 6.5c.58-.7.98-1.68.87-2.66-.84.03-1.86.56-2.46 1.26-.54.62-1.02 1.62-.89 2.58.94.07 1.9-.48 2.48-1.18Z" />
    </svg>
  );
}

export function LinuxIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M12 2.5c-2.2 0-3.7 1.8-3.7 4.2 0 1.1.2 2-.2 3-.8 1.9-2.4 3.4-2.4 5.9 0 2.3 1.5 3.6 3.1 3.9-.3.3-.6.7-.6 1.1 0 .6.6 1 1.6 1 .9 0 1.5-.3 1.8-.6h.8c.3.3.9.6 1.8.6 1 0 1.6-.4 1.6-1 0-.4-.3-.8-.6-1.1 1.6-.3 3.1-1.6 3.1-3.9 0-2.5-1.6-4-2.4-5.9-.4-1-.2-1.9-.2-3 0-2.4-1.5-4.2-3.7-4.2Zm-1.3 4.3a.8.8 0 1 1 0 1.6.8.8 0 0 1 0-1.6Zm2.6 0a.8.8 0 1 1 0 1.6.8.8 0 0 1 0-1.6ZM12 9c.9 0 1.8.4 1.8.9 0 .4-.9 1.1-1.8 1.1s-1.8-.7-1.8-1.1c0-.5.9-.9 1.8-.9Zm0 3c1.9 0 3.3 1.8 3.3 4 0 1.5-.9 2.6-3.3 2.6S8.7 17.5 8.7 16c0-2.2 1.4-4 3.3-4Z" />
    </svg>
  );
}

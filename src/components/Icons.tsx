import type { SVGProps } from 'react';
import type { ServiceIconKey } from '../config/siteConfig';

type IconProps = SVGProps<SVGSVGElement>;

/** Architectural floor-plan / spatial compass mark for Full-Service Design */
export function FullServiceIcon({ className = 'w-7 h-7', ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <rect x="4" y="4" width="24" height="24" />
      <path d="M4 15h11V4" />
      <path d="M15 28v-8h13" />
      <path d="M15 15a5 5 0 0 0 5-5" />
    </svg>
  );
}

/** Architectural drafting tablet / digital blueprint mark for E-Design */
export function EDesignIcon({ className = 'w-7 h-7', ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <rect x="4" y="6" width="24" height="17" rx="1.5" />
      <path d="M10 27h12" />
      <path d="M16 23v4" />
      <path d="M9 11h6v7H9z" />
      <path d="M19 12h4M19 16h4" />
    </svg>
  );
}

/** Tactile vessel & botanical arch mark for Space Refresh */
export function SpaceRefreshIcon({ className = 'w-7 h-7', ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <path d="M12 14h8l1.5 11.5a1.5 1.5 0 0 1-1.5 1.5h-8a1.5 1.5 0 0 1-1.5-1.5L12 14Z" />
      <path d="M13 14v-2.5a3 3 0 0 1 6 0V14" />
      <path d="M16 11.5V5" />
      <path d="M16 8.5c-2.5 0-4-1.5-4-3.5 2 0 4 1.2 4 3.5Z" />
      <path d="M16 9.5c2.5 0 4-1.5 4-3.5-2 0-4 1.2-4 3.5Z" />
    </svg>
  );
}

export function ServiceIcon({
  iconKey,
  className,
}: {
  iconKey: ServiceIconKey;
  className?: string;
}) {
  switch (iconKey) {
    case 'full-service':
      return <FullServiceIcon className={className} />;
    case 'e-design':
      return <EDesignIcon className={className} />;
    case 'space-refresh':
      return <SpaceRefreshIcon className={className} />;
  }
}

export function ArrowRightIcon({ className = 'w-4 h-4', ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.3}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <path d="M3.5 10h13" />
      <path d="M11.5 5l5 5-5 5" />
    </svg>
  );
}

export function ArrowLeftIcon({ className = 'w-4 h-4', ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.3}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <path d="M16.5 10h-13" />
      <path d="M8.5 5l-5 5 5 5" />
    </svg>
  );
}

export function MenuIcon({ className = 'w-6 h-6', ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.4}
      strokeLinecap="round"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <path d="M4 7h16" />
      <path d="M4 12h16" />
      <path d="M4 17h16" />
    </svg>
  );
}

export function CloseIcon({ className = 'w-6 h-6', ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.4}
      strokeLinecap="round"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <path d="M6 6l12 12" />
      <path d="M18 6L6 18" />
    </svg>
  );
}

export function CheckCircleIcon({ className = 'w-5 h-5', ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.4}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <circle cx="12" cy="12" r="9" />
      <path d="M8.5 12.5l2.5 2.5 4.5-5" />
    </svg>
  );
}

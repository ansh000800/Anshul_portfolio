import React from 'react';

const defaultProps = {
  width: 18,
  height: 18,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.75,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': 'true',
};

export function ArrowRightIcon({ size = 16 }) {
  return (
    <svg {...defaultProps} width={size} height={size}>
      <path d="M5 12h14" />
      <path d="m13 6 6 6-6 6" />
    </svg>
  );
}

export function ArrowUpRightIcon({ size = 16 }) {
  return (
    <svg {...defaultProps} width={size} height={size}>
      <path d="M7 17 17 7" />
      <path d="M8 7h9v9" />
    </svg>
  );
}

export function ArrowUpIcon({ size = 16 }) {
  return (
    <svg {...defaultProps} width={size} height={size}>
      <path d="M12 19V5" />
      <path d="m6 11 6-6 6 6" />
    </svg>
  );
}

export function DownloadIcon({ size = 16 }) {
  return (
    <svg {...defaultProps} width={size} height={size}>
      <path d="M12 3v12" />
      <path d="m7 10 5 5 5-5" />
      <path d="M5 20h14" />
    </svg>
  );
}

export function MenuIcon({ size = 20 }) {
  return (
    <svg {...defaultProps} width={size} height={size}>
      <path d="M4 7h16" />
      <path d="M4 12h16" />
      <path d="M4 17h16" />
    </svg>
  );
}

export function CloseIcon({ size = 20 }) {
  return (
    <svg {...defaultProps} width={size} height={size}>
      <path d="M6 6l12 12" />
      <path d="M18 6 6 18" />
    </svg>
  );
}

export function GitHubIcon({ size = 17 }) {
  return (
    <svg {...defaultProps} width={size} height={size}>
      <path d="M9 19c-4.3 1.4-4.3-2.5-6-3m12 5v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12.3 12.3 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21" />
    </svg>
  );
}

export function LinkedInIcon({ size = 17 }) {
  return (
    <svg {...defaultProps} width={size} height={size}>
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

export function MailIcon({ size = 17 }) {
  return (
    <svg {...defaultProps} width={size} height={size}>
      <rect width="20" height="16" x="2" y="4" rx="2" />
      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
    </svg>
  );
}

export function CodeIcon({ size = 18 }) {
  return (
    <svg {...defaultProps} width={size} height={size}>
      <path d="m16 18 6-6-6-6" />
      <path d="m8 6-6 6 6 6" />
    </svg>
  );
}

export function LayersIcon({ size = 18 }) {
  return (
    <svg {...defaultProps} width={size} height={size}>
      <path d="m12 2 9 4.5-9 4.5-9-4.5L12 2z" />
      <path d="m3 11.5 9 4.5 9-4.5" />
      <path d="m3 16.5 9 4.5 9-4.5" />
    </svg>
  );
}

export function CompassIcon({ size = 18 }) {
  return (
    <svg {...defaultProps} width={size} height={size}>
      <circle cx="12" cy="12" r="9" />
      <polygon points="15.5 8.5 13.5 13.5 8.5 15.5 10.5 10.5 15.5 8.5" />
    </svg>
  );
}

export function CloudIcon({ size = 18 }) {
  return (
    <svg {...defaultProps} width={size} height={size}>
      <path d="M17.5 19H7a4.5 4.5 0 0 1-.4-8.98A6 6 0 0 1 18.2 9.1a4 4 0 0 1-.7 7.9Z" />
    </svg>
  );
}

export function TerminalIcon({ size = 18 }) {
  return (
    <svg {...defaultProps} width={size} height={size}>
      <polyline points="4 17 10 11 4 5" />
      <line x1="12" x2="20" y1="19" y2="19" />
    </svg>
  );
}

export function LayoutIcon({ size = 18 }) {
  return (
    <svg {...defaultProps} width={size} height={size}>
      <rect width="18" height="18" x="3" y="3" rx="2" />
      <path d="M3 9h18" />
      <path d="M9 21V9" />
    </svg>
  );
}

export function SlidersIcon({ size = 18 }) {
  return (
    <svg {...defaultProps} width={size} height={size}>
      <line x1="4" x2="4" y1="21" y2="14" />
      <line x1="4" x2="4" y1="10" y2="3" />
      <line x1="12" x2="12" y1="21" y2="12" />
      <line x1="12" x2="12" y1="8" y2="3" />
      <line x1="20" x2="20" y1="21" y2="16" />
      <line x1="20" x2="20" y1="12" y2="3" />
      <line x1="2" x2="6" y1="14" y2="14" />
      <line x1="10" x2="14" y1="8" y2="8" />
      <line x1="18" x2="22" y1="16" y2="16" />
    </svg>
  );
}

export function PhoneIcon({ size = 17 }) {
  return (
    <svg {...defaultProps} width={size} height={size}>
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
    </svg>
  );
}

const ICON_MAP = {
  code: CodeIcon,
  layers: LayersIcon,
  compass: CompassIcon,
  cloud: CloudIcon,
  terminal: TerminalIcon,
  layout: LayoutIcon,
  sliders: SlidersIcon,
};

export function DynamicIcon({ name, size = 18 }) {
  const IconComponent = ICON_MAP[name] || CodeIcon;
  return <IconComponent size={size} />;
}

export function TrailheadIcon({ size = 17 }) {
  return (
    <svg {...defaultProps} width={size} height={size}>
      <path d="m3 19 6.5-10 4 6 2.5-3.5L21 19H3z" />
      <path d="M12 5a2 2 0 1 0 0 .01" />
    </svg>
  );
}

export function SocialIcon({ id, size = 17 }) {
  if (id === 'github') return <GitHubIcon size={size} />;
  if (id === 'linkedin') return <LinkedInIcon size={size} />;
  if (id === 'trailhead') return <TrailheadIcon size={size} />;
  return <MailIcon size={size} />;
}

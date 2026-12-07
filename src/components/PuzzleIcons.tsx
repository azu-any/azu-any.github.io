export const JIGSAW_PATH =
  "M13 13h27c-2-4-2-8 0-12 4-7 16-7 20 0 2 4 2 8 0 12h27v27c4-2 8-2 12 0 7 4 7 16 0 20-4 2-8 2-12 0v27H60c2 4 2 8 0 12-4 7-16 7-20 0-2-4-2-8 0-12H13V60c-4 2-8 2-12 0-7-4-7-16 0-20 4-2 8-2 12 0V13Z";

export function PuzzlePieceOutline({
  className = "h-6 w-6",
  filled = false,
}: {
  className?: string;
  filled?: boolean;
}) {
  return (
    <svg
      viewBox="-2 -2 104 104"
      aria-hidden="true"
      focusable="false"
      className={className}
    >
      <path
        d={JIGSAW_PATH}
        fill={filled ? "currentColor" : "none"}
        stroke="currentColor"
        strokeWidth="5"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function ToolGlyph({ tool }: { tool: string }) {
  const common = {
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.75,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true,
    className: "h-5 w-5 shrink-0",
  };

  switch (tool) {
    case "Swift":
      return (
        <svg {...common}>
          <path d="M4.5 6.5c5.2 6.5 9.2 5.8 14.5.8-2.1 5.1-5.2 8-9.8 8 3 2.2 6.1 2.9 10.6 1.4-3.8 5.2-12.1 5.9-15.3-10.2Z" />
        </svg>
      );
    case "SwiftUI":
      return (
        <svg {...common}>
          <rect x="4" y="4" width="16" height="16" rx="4" />
          <path d="M8.5 13.5 11 16l4.8-7.5" />
        </svg>
      );
    case "Objective-C":
      return (
        <svg {...common}>
          <path d="M8 7H5v10h3M16 7h3v10h-3" />
          <path d="M14.5 9.5a3.2 3.2 0 1 0 0 5" />
        </svg>
      );
    case "Xcode":
      return (
        <svg {...common}>
          <path d="m6.5 19.5 6.5-15 3 1.3-6.5 15Z" />
          <path d="m10 14 8.5-6.2 2 2.7L12 16.7Z" />
        </svg>
      );
    case "Python":
      return (
        <svg {...common}>
          <path d="M12 3c-4.5 0-4.5 2-4.5 4.5v2h5.5V11H5.5C3 11 3 16 5.5 16h2v-2.5c0-2 1.4-3.2 3.4-3.2h4c1.4 0 2.1-1.3 2.1-2.6V5.5C17 3.7 15 3 12 3Z" />
          <path d="M12 21c4.5 0 4.5-2 4.5-4.5v-2H11V13h7.5c2.5 0 2.5-5 0-5h-2v2.5c0 2-1.4 3.2-3.4 3.2h-4C7.7 13.7 7 15 7 16.3v2.2C7 20.3 9 21 12 21Z" />
        </svg>
      );
    case "Core ML":
      return (
        <svg {...common}>
          <circle cx="6" cy="12" r="2" />
          <circle cx="12" cy="6" r="2" />
          <circle cx="12" cy="18" r="2" />
          <circle cx="18" cy="12" r="2" />
          <path d="M7.7 10.9 10.3 7.1M7.7 13.1l2.6 3.8M13.7 7.1l2.6 3.8M13.7 16.9l2.6-3.8" />
        </svg>
      );
    case "visionOS":
      return (
        <svg {...common}>
          <path d="M3.5 10.5A4.5 4.5 0 0 1 8 6h8a4.5 4.5 0 0 1 4.5 4.5v2A3.5 3.5 0 0 1 17 16h-1.8c-1.1 0-2-.6-2.5-1.5l-.7-1.2-.7 1.2c-.5.9-1.4 1.5-2.5 1.5H7a3.5 3.5 0 0 1-3.5-3.5v-2Z" />
        </svg>
      );
    case "ESP32 & C":
      return (
        <svg {...common}>
          <rect x="7" y="7" width="10" height="10" rx="2" />
          <path d="M9 4v3M15 4v3M9 17v3M15 17v3M4 9h3M4 15h3M17 9h3M17 15h3" />
        </svg>
      );
    case "React":
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="1.6" />
          <ellipse cx="12" cy="12" rx="8.5" ry="3.4" />
          <ellipse cx="12" cy="12" rx="8.5" ry="3.4" transform="rotate(60 12 12)" />
          <ellipse cx="12" cy="12" rx="8.5" ry="3.4" transform="rotate(120 12 12)" />
        </svg>
      );
    case "Figma":
      return (
        <svg {...common}>
          <circle cx="9.5" cy="6.5" r="2.5" />
          <circle cx="14.5" cy="6.5" r="2.5" />
          <circle cx="9.5" cy="11.5" r="2.5" />
          <circle cx="14.5" cy="11.5" r="2.5" />
          <circle cx="9.5" cy="16.5" r="2.5" />
        </svg>
      );
    case "Git":
      return (
        <svg {...common}>
          <circle cx="7" cy="6" r="2" />
          <circle cx="7" cy="18" r="2" />
          <circle cx="17" cy="12" r="2" />
          <path d="M7 8v8M9 6.8C12 8 13 12 15 12" />
        </svg>
      );
    default:
      return (
        <svg {...common}>
          <path d="M5 18 9.5 6h1.5l4.5 12M6.8 14h6.4M17 10l3 8M20 10l-3 8" />
        </svg>
      );
  }
}

export function GitHubIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M9 19c-4.3 1.4-4.3-2.5-6-3m12 5v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12.3 12.3 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21" />
    </svg>
  );
}

export function LinkedInIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6Z" />
      <rect x="2" y="9" width="4" height="12" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

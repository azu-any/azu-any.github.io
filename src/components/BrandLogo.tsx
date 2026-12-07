import { useId } from "react";

interface BrandLogoProps {
  className?: string;
}

export function BrandLogo({ className = "h-7 w-7" }: BrandLogoProps) {
  const maskId = `az-puzzle-logo-${useId().replace(/:/g, "")}`;

  return (
    <svg
      viewBox="0 0 240 240"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      focusable="false"
      className={className}
    >
      <defs>
        <mask id={maskId}>
          <rect width="240" height="240" fill="white" />
          <path
            d="M 107 92 L 133 92 L 167 218 L 143 218 L 120 126 L 97 218 L 73 218 Z"
            fill="black"
          />
        </mask>
      </defs>
      <path
        d="M 64 62 L 101 62 C 101 62 93 52 93 38 C 93 21 105 10 120 10 C 135 10 147 21 147 38 C 147 52 139 62 139 62 L 176 62 A 18 18 0 0 1 194 80 L 194 117 C 194 117 204 109 218 109 C 231 109 238 121 238 136 C 238 151 231 163 218 163 C 204 163 194 155 194 155 L 194 198 A 18 18 0 0 1 176 216 L 64 216 A 18 18 0 0 1 46 198 L 46 155 C 46 155 36 163 22 163 C 9 163 2 151 2 136 C 2 121 9 109 22 109 C 36 109 46 117 46 117 L 46 80 A 18 18 0 0 1 64 62 Z"
        fill="currentColor"
        mask={`url(#${maskId})`}
      />
      <path d="M 120 126 L 143 216 L 97 216 Z" fill="var(--teal)" />
    </svg>
  );
}

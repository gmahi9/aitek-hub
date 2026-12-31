import type { ReactNode, SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement>;

function Glyph({ children, ...props }: IconProps & { children: ReactNode }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      {children}
    </svg>
  );
}

const paths: Record<string, ReactNode> = {
  sheets: (
    <>
      <rect x="4" y="3.5" width="16" height="17" rx="2" />
      <path d="M4 8.5h16M4 13h16M9.5 8.5V20.5" />
    </>
  ),
  clipboard: (
    <>
      <rect x="6" y="4.5" width="12" height="15.5" rx="2" />
      <rect x="9" y="3" width="6" height="3" rx="1" />
      <path d="M9 11h6M9 14.5h4" />
    </>
  ),
  steps: (
    <>
      <path d="M4 17h4.5V12.5H13V8H20" />
      <path d="M4 20h16" />
    </>
  ),
  compass: (
    <>
      <circle cx="12" cy="12" r="8" />
      <path d="m14.7 9.3-1.15 4.25-4.25 1.15 1.15-4.25 4.25-1.15z" />
    </>
  ),
  resume: (
    <>
      <path d="M7 3.5h7l4 4V20a1.5 1.5 0 0 1-1.5 1.5h-9.5A1.5 1.5 0 0 1 5.5 20V5A1.5 1.5 0 0 1 7 3.5z" />
      <path d="M14 3.8V8h4.2" />
      <circle cx="12" cy="12" r="1.7" />
      <path d="M9 17.2c.45-1.35 1.55-2.1 3-2.1s2.55.75 3 2.1" />
    </>
  ),
  interview: (
    <>
      <circle cx="9" cy="9" r="2.15" />
      <circle cx="16" cy="10" r="1.65" />
      <path d="M4.8 17.4c.55-2.05 2.05-3.25 4.2-3.25s3.65 1.2 4.2 3.25" />
      <path d="M13.6 14.4c.7-.35 1.4-.55 2.15-.55 1.45 0 2.6.85 3.1 2.25" />
    </>
  ),
  toolbox: (
    <>
      <path d="M8 8V6.7A1.7 1.7 0 0 1 9.7 5h4.6A1.7 1.7 0 0 1 16 6.7V8" />
      <rect x="3.5" y="8" width="17" height="11" rx="2" />
      <path d="M3.5 12.5h17M12 12.5v2.2" />
    </>
  ),
  generic: (
    <>
      <circle cx="12" cy="12" r="7.25" />
      <circle cx="12" cy="12" r="1.4" fill="currentColor" stroke="none" />
    </>
  ),
  roadmap: (
    <>
      <path d="M5 19V8.5L12 5l7 3.5V19" />
      <path d="M5 8.5 12 12l7-3.5M12 12v7" />
    </>
  ),
  api: (
    <>
      <path d="M8 8.5 4.5 12 8 15.5M16 8.5 19.5 12 16 15.5" />
      <path d="m13.2 7-2.4 10" />
    </>
  ),
  gift: (
    <>
      <rect x="4" y="10" width="16" height="9.5" rx="1.6" />
      <path d="M4 13.5h16M12 10v9.5" />
      <path d="M12 10c-2.4 0-4-1.2-4-2.6S9.4 5 12 7.2C14.6 5 16 6 16 7.4S14.4 10 12 10z" />
    </>
  ),
  star: (
    <>
      <path d="m12 4.2 2.1 4.4 4.8.6-3.5 3.3.9 4.8L12 15.2 7.7 17.3l.9-4.8-3.5-3.3 4.8-.6z" />
    </>
  ),
  home: (
    <>
      <path d="M4.5 11.2 12 5l7.5 6.2" />
      <path d="M7 10.8V19h10v-8.2" />
    </>
  ),
  clock: (
    <>
      <circle cx="12" cy="12" r="7.25" />
      <path d="M12 8.2V12l2.6 1.8" />
    </>
  ),
  build: (
    <>
      <path d="M14.2 6.2a3.4 3.4 0 0 0-4.7 4.7L5 15.4 8.6 19l4.5-4.5a3.4 3.4 0 0 0 4.7-4.7l-2.2 2.2-2.4-2.4z" />
    </>
  ),
  layers: (
    <>
      <path d="m12 4.5 8 4-8 4-8-4z" />
      <path d="m4 12.2 8 4 8-4M4 15.8l8 4 8-4" />
    </>
  ),
  docs: (
    <>
      <path d="M7 4.5h7.2L18.5 9v10.5H7z" />
      <path d="M14.2 4.6V9h4.2M9.5 12.5h5M9.5 15.5h5" />
    </>
  ),
  image: (
    <>
      <rect x="4" y="5.5" width="16" height="13" rx="2" />
      <circle cx="9" cy="10" r="1.4" />
      <path d="m7.5 16 3.2-3.4 2.3 2.3 2.2-2.6 3.3 3.7" />
    </>
  ),
  mic: (
    <>
      <rect x="9" y="4" width="6" height="10" rx="3" />
      <path d="M7 12.2a5 5 0 0 0 10 0M12 17.2V20" />
    </>
  ),
  search: (
    <>
      <circle cx="11" cy="11" r="6.25" />
      <path d="m16 16 4 4" />
    </>
  ),
  calendar: (
    <>
      <rect x="4" y="5.5" width="16" height="14" rx="2" />
      <path d="M8 4v3.2M16 4v3.2M4 10h16" />
    </>
  ),
  chat: (
    <>
      <path d="M5 6.5h14v9.2H9.2L5 19z" />
    </>
  ),
  video: (
    <>
      <rect x="3.5" y="7" width="12" height="10" rx="2" />
      <path d="m15.5 10.2 5-2.4v8.4l-5-2.4z" />
    </>
  ),
  code: (
    <>
      <path d="M8 8.5 4.5 12 8 15.5M16 8.5 19.5 12 16 15.5" />
      <path d="m13.2 7-2.4 10" />
    </>
  ),
  learn: (
    <>
      <path d="M4.5 8.2 12 5l7.5 3.2L12 11.4z" />
      <path d="M7.2 10.2v4.3c0 1.3 2.1 2.4 4.8 2.4s4.8-1.1 4.8-2.4v-4.3" />
    </>
  ),
};

export function AppIcon({ name, ...props }: IconProps & { name: string }) {
  return <Glyph {...props}>{paths[name] ?? paths.generic}</Glyph>;
}

export function Mark(props: IconProps) {
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true" {...props}>
      <rect width="32" height="32" rx="8" fill="#eef6fc" />
      <rect
        x="0.8"
        y="0.8"
        width="30.4"
        height="30.4"
        rx="7.2"
        fill="none"
        stroke="#c5e2f6"
      />
      <circle cx="16" cy="16" r="10.2" fill="none" stroke="#8ec4ea" strokeWidth="1.4" />
      <path fill="#1b3148" d="M16 8.2 23.4 23.2h-2.9l-1.5-3.4h-6l-1.5 3.4H8.6L16 8.2zm0 6.2-1.8 4h3.6l-1.8-4z" />
      <rect x="13.2" y="17.6" width="5.6" height="1.3" rx="0.65" fill="#1a6fe0" />
    </svg>
  );
}

export function SearchGlyph(props: IconProps) {
  return (
    <Glyph {...props}>
      <circle cx="11" cy="11" r="6.25" />
      <path d="m16 16 4 4" />
    </Glyph>
  );
}

export function GearGlyph(props: IconProps) {
  return (
    <Glyph {...props}>
      <circle cx="12" cy="12" r="3" />
      <path d="M12 3.5v2.2M12 18.3v2.2M3.5 12h2.2M18.3 12h2.2M6.1 6.1l1.6 1.6M16.3 16.3l1.6 1.6M17.9 6.1l-1.6 1.6M7.7 16.3l-1.6 1.6" />
    </Glyph>
  );
}

export function MenuGlyph(props: IconProps) {
  return (
    <Glyph {...props}>
      <path d="M4.5 7.5h15M4.5 12h15M4.5 16.5h15" />
    </Glyph>
  );
}

export function CloseGlyph(props: IconProps) {
  return (
    <Glyph {...props}>
      <path d="m7 7 10 10M17 7 7 17" />
    </Glyph>
  );
}

export function BackGlyph(props: IconProps) {
  return (
    <Glyph {...props}>
      <path d="M14.5 6.5 8 12l6.5 5.5M8.5 12H19" />
    </Glyph>
  );
}

export function ExternalGlyph(props: IconProps) {
  return (
    <Glyph {...props}>
      <path d="M10 7H6.8A1.8 1.8 0 0 0 5 8.8v8.4A1.8 1.8 0 0 0 6.8 19h8.4a1.8 1.8 0 0 0 1.8-1.8V14" />
      <path d="M13 5h6v6M19 5l-8 8" />
    </Glyph>
  );
}

import type { ReactNode } from 'react'

function Icon({ children, size = 28 }: { children: ReactNode; size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {children}
    </svg>
  )
}

export const HomeIcon = () => (
  <Icon>
    <path d="M4 11 12 4l8 7" />
    <path d="M6 10v9h12v-9" />
    <path d="M10 19v-5h4v5" />
  </Icon>
)
export const PathIcon = () => (
  <Icon>
    <circle cx="6" cy="18" r="2" />
    <circle cx="18" cy="6" r="2" />
    <path d="M8 18h6a3 3 0 0 0 0-6h-4a3 3 0 0 1 0-6h6" />
  </Icon>
)
export const NeckIcon = () => (
  <Icon>
    <path d="M6 4h12v16H6zM6 9.500h12M6 15h12M10 4v16M14 4v16" />
  </Icon>
)
export const TargetIcon = () => (
  <Icon>
    <circle cx="12" cy="12" r="8" />
    <circle cx="12" cy="12" r="3.5" />
  </Icon>
)
export const ChartIcon = () => (
  <Icon>
    <path d="M5 20V10" />
    <path d="M12 20V4" />
    <path d="M19 20v-7" />
  </Icon>
)
export const GearIcon = () => (
  <Icon>
    <circle cx="12" cy="12" r="3" />
    <path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M18.4 5.6l-2.1 2.1M7.7 16.3l-2.1 2.1" />
  </Icon>
)
export const CheckIcon = () => (
  <Icon size={22}>
    <path d="m5 12.500 4.500 4.500L19 7" strokeWidth="3.4" />
  </Icon>
)
export const LockIcon = () => (
  <Icon size={22}>
    <rect x="5" y="11" width="14" height="9.500" rx="2.500" />
    <path d="M8 11V8a4 4 0 0 1 8 0v3" />
  </Icon>
)
export const CloseIcon = () => (
  <Icon size={26}>
    <path d="m6 6 12 12M18 6 6 18" strokeWidth="3.2" />
  </Icon>
)
export const PlayIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M7 4.5v15l13-7.5z" fill="currentColor" stroke="currentColor" strokeWidth="2.4" strokeLinejoin="round" />
  </svg>
)

const filled = { fill: 'currentColor', stroke: 'currentColor', strokeWidth: 2, strokeLinejoin: 'round' as const }
export const StarIcon = () => (
  <svg width="34" height="34" viewBox="0 0 24 24" aria-hidden="true">
    <path d="m12 3 2.7 5.6 6.1.8-4.5 4.3 1.1 6.1L12 16.9 6.6 19.8l1.1-6.1L3.2 9.4l6.1-.8z" {...filled} />
  </svg>
)
export const FlameIcon = () => (
  <svg width="34" height="34" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M12 2.5c1 4 5.500 6 5.500 11a5.500 5.500 0 0 1-11 0c0-2.200 1-3.800 2.200-5 0 2 1 3 2 3 0-3.500-1-5.500 1.300-9z" {...filled} />
  </svg>
)
export const CalendarIcon = () => (
  <svg width="34" height="34" viewBox="0 0 24 24" aria-hidden="true">
    <rect x="3.5" y="5" width="17" height="15.5" rx="3" {...filled} />
    <path d="M8 3v4M16 3v4" stroke="#1d1347" strokeWidth="2.4" strokeLinecap="round" />
    <path d="M3.5 10h17" stroke="#1d1347" strokeWidth="2" />
  </svg>
)

/** Médiator : l'image du curseur de progression. */
export function Pick({ size = 26, color = '#ffd23f' }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="M12 2.5c5 0 8.5 2.6 8.5 7 0 6-5.4 11-8.5 12-3.1-1-8.5-6-8.5-12 0-4.4 3.5-7 8.5-7z"
        fill={color}
        stroke="#1d1347"
        strokeWidth="2.6"
        strokeLinejoin="round"
      />
    </svg>
  )
}

/** Logo : un médiator qui sourit. */
export function Logo({ size = 40 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" aria-hidden="true">
      <path
        d="M24 3c10 0 17 5.2 17 14 0 12-10.8 22-17 24-6.2-2-17-12-17-24C7 8.200 14 3 24 3z"
        fill="#7b5cff"
        stroke="#1d1347"
        strokeWidth="3.5"
        strokeLinejoin="round"
      />
      <circle cx="17.500" cy="18" r="3.400" fill="#fff" />
      <circle cx="30.500" cy="18" r="3.400" fill="#fff" />
      <circle cx="18" cy="18.500" r="1.700" fill="#1d1347" />
      <circle cx="31" cy="18.500" r="1.700" fill="#1d1347" />
      <path d="M17.500 26q6.500 6 13 0" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" />
    </svg>
  )
}

import React from 'react'

// Line icons drawn on a 48×48 grid. SketchIcon renders each one twice, the second copy
// nudged and faded, so it reads like a pencil doodle on the graph paper.
const shapes = {
  cloud: (
    <>
      <path d="M14 35h21a8 8 0 0 0 1-16 11 11 0 0 0-21-2 9 9 0 0 0-1 18z" />
      <path d="M19 28h10M24 23v10" />
    </>
  ),
  chip: (
    <>
      <rect x="13" y="13" width="22" height="22" rx="2" />
      <rect x="19" y="19" width="10" height="10" />
      <path d="M18 13V7M24 13V7M30 13V7M18 41v-6M24 41v-6M30 41v-6M13 18H7M13 24H7M13 30H7M41 18h-6M41 24h-6M41 30h-6" />
    </>
  ),
  servers: (
    <>
      <rect x="9" y="8" width="30" height="9" rx="1.5" />
      <rect x="9" y="20" width="30" height="9" rx="1.5" />
      <rect x="9" y="32" width="30" height="9" rx="1.5" />
      <path d="M14 12.5h.01M14 24.5h.01M14 36.5h.01M24 12.5h10M24 24.5h10M24 36.5h10" />
    </>
  ),
  car: (
    <>
      <path d="M6 31v-6l5-1.5 6-7.5h14l7 7.5 4 1.5v6h-3M18 31h12M10 31H6" />
      <path d="M11 23.5h27M25 16v7.5" />
      <circle cx="14" cy="31" r="4" />
      <circle cx="34" cy="31" r="4" />
    </>
  ),
  browser: (
    <>
      <rect x="7" y="10" width="34" height="28" rx="2" />
      <path d="M7 17h34M11 13.5h.01M14.5 13.5h.01M18 13.5h.01M14 25h12M14 30h20" />
    </>
  ),
  atm: (
    <>
      <rect x="11" y="6" width="26" height="36" rx="2" />
      <rect x="15" y="10" width="18" height="11" />
      <path d="M17 26h3M22 26h3M27 26h3M17 30h3M22 30h3M27 30h3M18 36h12" />
    </>
  ),
  neural: (
    <>
      <path d="M10 14l14-4M10 14l14 10M10 14l14 14M10 34l14-24M10 34l14-10M10 34l14 4M24 10l14 14M24 24h14M24 38l14-14" />
      <circle cx="10" cy="14" r="3" />
      <circle cx="10" cy="34" r="3" />
      <circle cx="24" cy="10" r="3" />
      <circle cx="24" cy="24" r="3" />
      <circle cx="24" cy="38" r="3" />
      <circle cx="38" cy="24" r="3" />
    </>
  ),
  fridge: (
    <>
      <rect x="14" y="5" width="20" height="38" rx="2" />
      <path d="M14 19h20M18 10v5M18 24v8M38 9a5 5 0 0 1 0 7M41 6a9 9 0 0 1 0 13" />
    </>
  ),
  antenna: (
    <>
      <path d="M24 18v24M17 42h14M24 18l-6 24M24 18l6 24" />
      <circle cx="24" cy="15" r="3" />
      <path d="M16 9a11 11 0 0 0 0 12M32 9a11 11 0 0 1 0 12M11 5a17 17 0 0 0 0 20M37 5a17 17 0 0 1 0 20" />
    </>
  ),
  board: (
    <>
      <rect x="5" y="11" width="38" height="26" rx="2" />
      <path d="M10 15h.01M14 15h.01M18 15h.01M22 15h.01M26 15h.01M30 15h.01M34 15h.01" />
      <rect x="17" y="21" width="11" height="11" />
      <path d="M43 21h-5v8h5M5 25h4" />
      <circle cx="33" cy="32" r="1.5" />
    </>
  ),
  bookmark: (
    <>
      <rect x="7" y="9" width="34" height="30" rx="2" />
      <path d="M7 33l10-10 8 8 5-5 11 11" />
      <path d="M30 9v12l4-3 4 3V9" />
    </>
  ),
  eye: (
    <>
      <path d="M5 24c5-8 11-12 19-12s14 4 19 12c-5 8-11 12-19 12S10 32 5 24z" />
      <circle cx="24" cy="24" r="6" />
      <path d="M24 22v4M8 8l5 5M40 8l-5 5" />
    </>
  ),
}

function SketchIcon({ name, size = 26, className = '' }) {
  const shape = shapes[name]
  if (!shape) return null
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      aria-hidden="true"
      className={`sketch-icon ${className}`}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <g>{shape}</g>
      <g transform="translate(0.9 0.8)" opacity="0.35">{shape}</g>
    </svg>
  )
}

export default SketchIcon

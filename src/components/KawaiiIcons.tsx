import type { SVGProps } from 'react'
import type { ToolLogoItem } from '../data/portfolio'

export function KuromiEmblemIcon({ className = 'w-7 h-7' }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
      {/* Jester hood ears */}
      <path
        d="M8 16L4 5.5C3.6 4.4 4.8 3.5 5.8 4.1L14.5 10.2C16.2 9.4 18 9 20 9C22 9 23.8 9.4 25.5 10.2L34.2 4.1C35.2 3.5 36.4 4.4 36 5.5L32 16C34 18.6 35 21.8 34.6 25.2C34 30.8 28.4 34.5 20 34.5C11.6 34.5 6 30.8 5.4 25.2C5 21.8 6 18.6 8 16Z"
        fill="#24133d"
        stroke="#c9a0ff"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      {/* Ear pom-poms */}
      <circle cx="4.5" cy="4.5" r="2.1" fill="#d8b4fe" />
      <circle cx="35.5" cy="4.5" r="2.1" fill="#d8b4fe" />
      {/* Pink forehead skull */}
      <circle cx="20" cy="14.8" r="3.4" fill="#f3a6e6" />
      <circle cx="18.7" cy="14.5" r="0.8" fill="#24133d" />
      <circle cx="21.3" cy="14.5" r="0.8" fill="#24133d" />
      <rect x="18.6" y="17.3" width="2.8" height="1.3" rx="0.6" fill="#f3a6e6" />
      {/* Face */}
      <ellipse cx="20" cy="25.2" rx="10.2" ry="7" fill="#fdf7ff" />
      {/* Hood peak */}
      <path d="M16 19.2L20 22L24 19.2" fill="#24133d" />
      {/* Eyes */}
      <ellipse cx="15.2" cy="24.6" rx="1.5" ry="2" fill="#1f1035" />
      <ellipse cx="24.8" cy="24.6" rx="1.5" ry="2" fill="#1f1035" />
      {/* Cheeks & smile */}
      <circle cx="12.3" cy="27.1" r="1.2" fill="#f4a8e8" opacity="0.85" />
      <circle cx="27.7" cy="27.1" r="1.2" fill="#f4a8e8" opacity="0.85" />
      <path
        d="M18.6 27.6C19.3 28.4 20.7 28.4 21.4 27.6"
        stroke="#1f1035"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
    </svg>
  )
}

export function SketchyHeartIcon({
  className = 'w-5 h-5',
  ...props
}: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 28 28"
      fill="none"
      className={className}
      aria-hidden="true"
      {...props}
    >
      <path
        d="M14.2 22.8C14.2 22.8 5.2 16.8 4.4 10.6C3.9 7 6.8 4.5 9.8 5C12.1 5.4 13.6 7.1 14.3 8.8C15.5 6.8 17.8 4.8 20.4 5.3C23.5 5.9 24.8 9.2 23.4 12.6C21.6 17 14.2 22.8 14.2 22.8Z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export function SketchyCrownIcon({
  className = 'w-11 h-11',
  ...props
}: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 56 44"
      fill="none"
      className={className}
      aria-hidden="true"
      {...props}
    >
      <path
        d="M10 35L6 15L18.5 23.5L28 9L37.5 23.5L50 15L46 35H10Z"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="rgba(176, 120, 244, 0.16)"
      />
      <path
        d="M11 39H45"
        stroke="currentColor"
        strokeOpacity="0.85"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <circle cx="6" cy="12" r="2.3" fill="currentColor" />
      <circle cx="28" cy="6" r="2.6" fill="currentColor" />
      <circle cx="50" cy="12" r="2.3" fill="currentColor" />
    </svg>
  )
}

export function HeroUnderlineSwoosh({ className = 'w-full h-4' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 420 20"
      fill="none"
      preserveAspectRatio="none"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="heroSwooshGrad" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="rgba(182, 132, 248, 0.12)" />
          <stop offset="35%" stopColor="rgba(212, 174, 255, 0.85)" />
          <stop offset="70%" stopColor="rgba(198, 146, 255, 0.72)" />
          <stop offset="100%" stopColor="rgba(176, 120, 244, 0.08)" />
        </linearGradient>
      </defs>
      <path
        d="M6 14C115 4 285 3 414 11"
        stroke="url(#heroSwooshGrad)"
        strokeWidth="3.2"
        strokeLinecap="round"
      />
    </svg>
  )
}

export function GamepadIcon({ className = 'w-6 h-6' }: { className?: string }) {
  return (
    <svg viewBox="0 0 28 22" fill="none" className={className} aria-hidden="true">
      <path
        d="M7.8 3.5H20.2C23.5 3.5 25.8 6.3 26.2 9.8L26.7 14.5C27 17.1 24.9 19 22.7 18.2L19.4 15.5H8.6L5.3 18.2C3.1 19 1 17.1 1.3 14.5L1.8 9.8C2.2 6.3 4.5 3.5 7.8 3.5Z"
        fill="#a876f0"
        stroke="#e8d6ff"
        strokeWidth="1.3"
      />
      {/* D-Pad */}
      <path
        d="M7.6 7.4V11.8M5.4 9.6H9.8"
        stroke="#220e3f"
        strokeWidth="1.9"
        strokeLinecap="round"
      />
      {/* Buttons */}
      <circle cx="19.2" cy="8" r="1.15" fill="#220e3f" />
      <circle cx="21.4" cy="9.9" r="1.15" fill="#220e3f" />
      <circle cx="19.2" cy="11.7" r="1.15" fill="#220e3f" />
      <circle cx="17" cy="9.9" r="1.15" fill="#220e3f" />
    </svg>
  )
}

export function SparkleStar({
  className = 'w-4 h-4',
  ...props
}: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
      {...props}
    >
      <path d="M12 1.5L14.4 9.6L22.5 12L14.4 14.4L12 22.5L9.6 14.4L1.5 12L9.6 9.6Z" />
    </svg>
  )
}

export function TechLogo({ id, className = 'w-9 h-9' }: { id: ToolLogoItem['id']; className?: string }) {
  switch (id) {
    case 'python':
      return (
        <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
          <path
            fill="#3776AB"
            d="M23.8 4C14.7 4 15.3 8 15.3 8v4.1h8.7v1.3H11.8S6 12.7 6 22s5.1 9 5.1 9h3v-4.4s-.2-5.1 5-5.1h8.6s4.8.1 4.8-4.7V9S33.3 4 23.8 4zm-4.7 2.9a1.55 1.55 0 1 1 0 3.1 1.55 1.55 0 0 1 0-3.1z"
          />
          <path
            fill="#FFD43B"
            d="M24.2 44c9.1 0 8.5-4 8.5-4v-4.1H24v-1.3h12.2S42 35.3 42 26s-5.1-9-5.1-9h-3v4.4s.2 5.1-5 5.1h-8.6s-4.8-.1-4.8 4.7V39s-.8 5 8.7 5zm4.7-2.9a1.55 1.55 0 1 1 0-3.1 1.55 1.55 0 0 1 0 3.1z"
          />
        </svg>
      )
    case 'cpp':
      return (
        <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
          <path
            fill="#00599C"
            d="M42.2 14.4L25.6 4.8a3.2 3.2 0 0 0-3.2 0L5.8 14.4A3.2 3.2 0 0 0 4.2 17.2v13.6a3.2 3.2 0 0 0 1.6 2.8l16.6 9.6a3.2 3.2 0 0 0 3.2 0l16.6-9.6a3.2 3.2 0 0 0 1.6-2.8V17.2a3.2 3.2 0 0 0-1.6-2.8z"
          />
          <path
            fill="#659AD2"
            d="M24 24l19.8 11.4a3.2 3.2 0 0 0 .4-1.6V17.2a3.2 3.2 0 0 0-1.6-2.8L25.6 4.8A3.2 3.2 0 0 0 24 4.4V24z"
            opacity="0.35"
          />
          <path
            fill="#FFFFFF"
            d="M24 34.4c-5.7 0-10.4-4.7-10.4-10.4S18.3 13.6 24 13.6c3.7 0 7.1 2 9 5.2l-4.5 2.6a5.2 5.2 0 0 0-9.7 2.6 5.2 5.2 0 0 0 9.7 2.6l4.5 2.6c-1.9 3.2-5.3 5.2-9 5.2z"
          />
          <path
            fill="#FFFFFF"
            d="M35.5 23h-1.6v-1.6h-1.4V23h-1.6v1.4h1.6V26h1.4v-1.6h1.6V23zm5.5 0h-1.6v-1.6H38V23h-1.6v1.4H38V26h1.4v-1.6H41V23z"
          />
        </svg>
      )
    case 'java':
      return (
        <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
          <path
            fill="#EA2D2E"
            d="M24.2 6.5c2.2 3.3-3.9 5.5-2.1 8.8 1.4 2.5 4.4 2.3 2.5 6.1 3.7-2.6 2.6-5.7.9-7.8-1.4-1.8 1.1-4-1.3-7.1zm5.8 3.2c1 2.4-2.5 4.1-1.3 6.8.7 1.6 2.5 2.4 1.3 4.8 2.4-1.9 2.1-4.1.7-5.8-1.1-1.4.4-3-.7-5.8z"
          />
          <path
            fill="#5382A1"
            d="M17.5 31.2c-4.2 1.2 2.4 3.6 7.8 3.3 2.5-.1 5.8-.7 7.1-1.7-1.6.5-4.3.7-6.7.6-4.2-.2-6.5-1.1-8.2-2.2zm-1.1 4.2c-4.4 1.2 2.7 3.9 9 3.5 3.2-.2 6.5-.9 8-2.1-2 .6-5.1.9-8 .8-4.7-.1-7.4-1.1-9-2.2zm18.7-9.6c1.5-1.7 4-1.3 4.2.5.3 2.1-2 3.8-5.1 4.6 1.7-1.4 2.9-2.7 2.5-3.8-.3-.9-1.1-1-1.6-1.3zm-19.2 1.2c-1.5.5 2.4 2.2 8.2 2 3-.1 6.7-.7 8.4-1.7-2.1.4-5.7.7-8.7.6-4.1-.2-6.6-.7-7.9-.9zm-4 12.1c5.1 2.2 18.1 2.6 24.4.1-2 .9-15.6 1.5-24.4-.1z"
          />
        </svg>
      )
    case 'html5':
      return (
        <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
          <path fill="#E34F26" d="M8 6l2.9 32.5L24 42l13.1-3.5L40 6H8z" />
          <path fill="#EF652A" d="M24 39.2l10.6-2.9L37.1 8.8H24v30.4z" />
          <path
            fill="#FFFFFF"
            d="M24 19.7h-5.8l-.4-4.2H24v-4H13.3l1.1 12.2H24v-4zm0 10.6l-4.5-1.2-.3-3.2h-4l.5 6.4L24 34.6v-4.3z"
          />
          <path
            fill="#EBEBEB"
            d="M24 19.7v4h5.3l-.5 5.4-4.8 1.2v4.3l8.3-2.3 1.1-12.6H24zm0-8.2v4h10.2l.3-4H24z"
          />
        </svg>
      )
    case 'css3':
      return (
        <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
          <path fill="#1572B6" d="M8 6l2.9 32.5L24 42l13.1-3.5L40 6H8z" />
          <path fill="#33A9DC" d="M24 39.2l10.6-2.9L37.1 8.8H24v30.4z" />
          <path
            fill="#FFFFFF"
            d="M24 19.7h-9.8l.4 4H24v-4zm0-8.2H13.4l.4 4H24v-4zm0 18.8l-4.6-1.2-.3-3.2h-4l.5 6.4 8.4 2.3v-4.3z"
          />
          <path
            fill="#EBEBEB"
            d="M24 19.7v4h5.3l-.5 5.4-4.8 1.2v4.3l8.3-2.3 1.5-17.2.4-3.6H24v4h6l-.4 4.2H24z"
          />
        </svg>
      )
    case 'arduino':
      return (
        <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
          <path
            d="M14.5 31c-4.4 0-8-3.4-8-7.5s3.6-7.5 8-7.5c3.8 0 6.8 2.9 9.5 7.5 2.7 4.6 5.7 7.5 9.5 7.5 4.4 0 8-3.4 8-7.5s-3.6-7.5-8-7.5c-3.8 0-6.8 2.9-9.5 7.5-2.7 4.6-5.7 7.5-9.5 7.5z"
            fill="none"
            stroke="#1db3b8"
            strokeWidth="3.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path d="M11.5 23.5h5.8" stroke="#62e3e8" strokeWidth="2.4" strokeLinecap="round" />
          <path
            d="M30.7 23.5h5.8M33.6 20.6v5.8"
            stroke="#62e3e8"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          <text
            x="24"
            y="43"
            textAnchor="middle"
            fill="#62e3e8"
            fontSize="8.5"
            fontWeight="700"
            fontFamily="Nunito, sans-serif"
          >
            Arduino
          </text>
        </svg>
      )
  }
}

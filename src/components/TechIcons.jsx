import React from 'react'

export function TechLogo({ id, className = 'w-8 h-8' }) {
  switch (id) {
    case 'react':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <circle cx="16" cy="16" r="2.6" fill="#61DAFB" />
          <ellipse cx="16" cy="16" rx="12" ry="4.6" stroke="#61DAFB" strokeWidth="1.7" />
          <ellipse
            cx="16"
            cy="16"
            rx="12"
            ry="4.6"
            stroke="#61DAFB"
            strokeWidth="1.7"
            transform="rotate(60 16 16)"
          />
          <ellipse
            cx="16"
            cy="16"
            rx="12"
            ry="4.6"
            stroke="#61DAFB"
            strokeWidth="1.7"
            transform="rotate(120 16 16)"
          />
        </svg>
      )
    case 'tailwind':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <path
            d="M16 7.5c-4.27 0-6.93 2.13-8 6.4 1.6-2.13 3.47-2.93 5.6-2.4 1.22.3 2.09 1.18 3.05 2.16 1.57 1.6 3.39 3.44 7.35 3.44 4.27 0 6.93-2.13 8-6.4-1.6 2.13-3.47 2.93-5.6 2.4-1.22-.3-2.09-1.18-3.05-2.16C21.78 9.34 19.96 7.5 16 7.5ZM8 17.1c-4.27 0-6.93 2.13-8 6.4 1.6-2.13 3.47-2.93 5.6-2.4 1.22.3 2.09 1.18 3.05 2.16 1.57 1.6 3.39 3.44 7.35 3.44 4.27 0 6.93-2.13 8-6.4-1.6 2.13-3.47 2.93-5.6 2.4-1.22-.3-2.09-1.18-3.05-2.16-1.57-1.6-3.39-3.44-7.35-3.44Z"
            fill="#38BDF8"
            transform="scale(0.92) translate(1.3, 1.5)"
          />
        </svg>
      )
    case 'android':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <path
            d="M21.8 11.4 23.8 8a.6.6 0 0 0-.22-.82.6.6 0 0 0-.82.22l-2.04 3.47a12.3 12.3 0 0 0-9.44 0L9.24 7.4a.6.6 0 0 0-.82-.22.6.6 0 0 0-.22.82l2 3.4C6.95 13.1 4.78 16.32 4.5 20.1h23c-.28-3.78-2.45-7-5.7-8.7ZM11.5 17.2a1.15 1.15 0 1 1 0-2.3 1.15 1.15 0 0 1 0 2.3Zm9 0a1.15 1.15 0 1 1 0-2.3 1.15 1.15 0 0 1 0 2.3Z"
            fill="#3DDC84"
          />
          <rect x="6.5" y="21.5" width="19" height="4.2" rx="2.1" fill="#3DDC84" opacity="0.85" />
        </svg>
      )
    case 'figma':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <path d="M12 27a4 4 0 0 0 4-4v-4h-4a4 4 0 0 0 0 8Z" fill="#0ACF83" />
          <path d="M8 15a4 4 0 0 1 4-4h4v8h-4a4 4 0 0 1-4-4Z" fill="#A259FF" />
          <path d="M8 7a4 4 0 0 1 4-4h4v8h-4a4 4 0 0 1-4-4Z" fill="#F24E1E" />
          <path d="M16 3h4a4 4 0 0 1 0 8h-4V3Z" fill="#FF7262" />
          <path d="M24 15a4 4 0 1 1-8 0 4 4 0 0 1 8 0Z" fill="#1ABCFE" />
        </svg>
      )
    case 'adobexd':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <rect x="3" y="3" width="26" height="26" rx="6" fill="#470137" stroke="#FF61F6" strokeWidth="1.5" />
          <path
            d="M9.2 10.5h2.4l2.1 4.1 2.1-4.1h2.3l-3.1 5.4 3.3 5.6h-2.4l-2.3-4.3-2.3 4.3H8.9l3.3-5.6-3-5.4Zm12.4 10.8c-2 0-3.3-1.4-3.3-3.7 0-2.4 1.4-3.8 3.5-3.8.5 0 .9.1 1.3.2v-3.5h2.2v10.5c-.9.2-2.1.3-3.7.3Zm.4-5.7c-1 0-1.6.7-1.6 2 0 1.3.6 2 1.5 2 .5 0 .9-.1 1.2-.2v-3.5c-.3-.2-.7-.3-1.1-.3Z"
            fill="#FF61F6"
          />
        </svg>
      )
    case 'coreldraw':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <path
            d="M16 3.5C10.8 3.5 7 7.4 7 12.5c0 4.9 3.6 9.5 7.4 12.1h3.2C21.4 22 25 17.4 25 12.5c0-5.1-3.8-9-9-9Z"
            fill="#69B342"
          />
          <path
            d="M16 4c-2.6 0-4.3 3.7-4.3 8.5 0 4.4 1.6 8.6 4.3 11.4 2.7-2.8 4.3-7 4.3-11.4C20.3 7.7 18.6 4 16 4Z"
            fill="#9EE065"
          />
          <rect x="13.5" y="25.8" width="5" height="2.7" rx="1" fill="#D9F99D" />
        </svg>
      )
    case 'illustrator':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <rect x="3" y="3" width="26" height="26" rx="6" fill="#330000" stroke="#FF9A00" strokeWidth="1.5" />
          <path
            d="M14.4 18.6h-3.6l-.8 2.9H7.6l3.7-11.3h2.8l3.7 11.3h-2.5l-.9-2.9Zm-3-1.9h2.5l-1.2-4.3h-.1l-1.2 4.3Zm8-5.1a1.25 1.25 0 1 1 2.5 0 1.25 1.25 0 0 1-2.5 0Zm.1 2.3h2.3v7.6h-2.3v-7.6Z"
            fill="#FF9A00"
          />
        </svg>
      )
    case 'antigravity':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <defs>
            <linearGradient id="agLogoGrad" x1="6" y1="26" x2="26" y2="5" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#60A5FA" />
              <stop offset="50%" stopColor="#818CF8" />
              <stop offset="100%" stopColor="#34D399" />
            </linearGradient>
          </defs>
          <path
            d="M16 4.5c1.1 0 1.9.7 2.5 2L26.2 24c.5 1.1-.2 2.2-1.3 2.2-.8 0-1.5-.4-2.1-1.1-1.9-2.3-4.2-3.5-6.8-3.5s-4.9 1.2-6.8 3.5c-.6.7-1.3 1.1-2.1 1.1-1.1 0-1.8-1.1-1.3-2.2L13.5 6.5c.6-1.3 1.4-2 2.5-2Z"
            fill="url(#agLogoGrad)"
          />
          <circle cx="16" cy="14.5" r="2.2" fill="#06070b" opacity="0.65" />
        </svg>
      )
    default:
      return null
  }
}

export function SocialIcon({ name, className = 'w-4 h-4' }) {
  switch (name) {
    case 'LinkedIn':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
          <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
        </svg>
      )
    case 'GitHub':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
          <path d="M12 2A10 10 0 0 0 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.87 1.52 2.34 1.07 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2Z" />
        </svg>
      )
    case 'WhatsApp':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
          <path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.816 9.816 0 0 0 12.04 2m5.81 14.08c-.24.69-1.42 1.31-1.97 1.39-.51.07-1.16.1-1.87-.12-.43-.14-.99-.33-1.7-.63-2.99-1.29-4.94-4.3-5.09-4.5-.15-.2-1.21-1.61-1.21-3.08 0-1.46.77-2.18 1.04-2.48.27-.3.59-.37.79-.37.2 0 .4 0 .57.01.18.01.43-.07.67.51.25.6.84 2.06.92 2.21.07.15.12.32.02.52-.1.2-.15.32-.3.5-.15.17-.31.39-.44.52-.15.15-.3.31-.13.61.17.3.77 1.27 1.65 2.06 1.14 1.02 2.1 1.33 2.4 1.48.3.15.47.12.64-.08.18-.2.74-.86.94-1.16.2-.3.4-.25.67-.15.27.1 1.73.82 2.03.96.3.15.5.22.57.35.07.12.07.72-.17 1.41Z" />
        </svg>
      )
    case 'Instagram':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
          <path d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2m-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6m9.65 1.5a1.25 1.25 0 0 1 1.25 1.25A1.25 1.25 0 0 1 17.25 8 1.25 1.25 0 0 1 16 6.75a1.25 1.25 0 0 1 1.25-1.25M12 7a5 5 0 0 1 5 5 5 5 0 0 1-5 5 5 5 0 0 1-5-5 5 5 0 0 1 5-5m0 2a3 3 0 0 0-3 3 3 3 0 0 0 3 3 3 3 0 0 0 3-3 3 3 0 0 0-3-3Z" />
        </svg>
      )
    default:
      return null
  }
}

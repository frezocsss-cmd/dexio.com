const paths = {
  'arrow-up-right': <><path d="M5 19L19 5" /><path d="M8 5h11v11" /></>,
  'arrow-right': <><path d="M4 12h15" /><path d="M13 6l6 6-6 6" /></>,
  'arrow-down': <><path d="M12 4v15" /><path d="M6 13l6 6 6-6" /></>,
  'chevron-down': <path d="M6 9l6 6 6-6" />,
  close: <><path d="M6 6l12 12" /><path d="M18 6L6 18" /></>,
  plus: <><path d="M12 5v14" /><path d="M5 12h14" /></>,
  check: <path d="M5 12.5l4.5 4.5L19 7" />,
  external: <><path d="M13 5h6v6" /><path d="M19 5l-8 8" /><path d="M18 14v4a1 1 0 01-1 1H6a1 1 0 01-1-1V7a1 1 0 011-1h4" /></>,
  sun: <><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" /></>,
  moon: <path d="M20.5 14.2A8.5 8.5 0 019.8 3.5a8.5 8.5 0 1010.7 10.7Z" />,
  mail: <><rect x="3" y="5" width="18" height="14" rx="1.5" /><path d="M3.5 6l8.5 6 8.5-6" /></>,
  pin: <><path d="M12 21s6-5.2 6-11a6 6 0 10-12 0c0 5.8 6 11 6 11Z" /><circle cx="12" cy="10" r="2" /></>,
  mobile: <><rect x="7" y="2.5" width="10" height="19" rx="2" /><path d="M10.5 18.5h3" /><path d="M10 5.5h4" /></>,
  desktop: <><rect x="3" y="4" width="18" height="12" rx="1.5" /><path d="M9 20h6" /><path d="M12 16v4" /><path d="M6 8h6" /></>,
  web: <><circle cx="12" cy="12" r="9" /><path d="M3 12h18" /><path d="M12 3c2.5 2.4 3.8 5.4 3.8 9S14.5 18.6 12 21c-2.5-2.4-3.8-5.4-3.8-9S9.5 5.4 12 3Z" /></>,
  pen: <><path d="M12 3l3.4 6.6L22 12l-6.6 2.4L12 21l-3.4-6.6L2 12l6.6-2.4L12 3Z" /><circle cx="12" cy="12" r="1.4" /></>,
  layers: <><path d="M12 3l9 5-9 5-9-5 9-5Z" /><path d="M3 13l9 5 9-5" /><path d="M3 17l9 5 9-5" /></>,
  code: <><path d="M8.5 7L4 12l4.5 5" /><path d="M15.5 7L20 12l-4.5 5" /><path d="M13.5 4l-3 16" /></>,
  compass: <><circle cx="12" cy="12" r="9" /><path d="M15.5 8.5l-2.2 4.8-4.8 2.2 2.2-4.8 4.8-2.2Z" /></>,
  target: <><circle cx="12" cy="12" r="9" /><circle cx="12" cy="12" r="5" /><circle cx="12" cy="12" r="1.5" /></>,
  spark: <><path d="M12 2l1.9 6.1L20 10l-6.1 1.9L12 18l-1.9-6.1L4 10l6.1-1.9L12 2Z" /><path d="M19 16l.8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8L19 16Z" /></>,
  rocket: <><path d="M14 4c3.5 1 6 3.5 7 7l-7 6-6-6 6-7Z" /><path d="M8 14l-3 1 1 4 4-1" /><path d="M10 18l-1 3 3-1" /><circle cx="15" cy="9" r="1.4" /></>,
  chart: <><path d="M4 19V5" /><path d="M4 19h16" /><path d="M7 15l4-5 3 3 5-7" /></>,
  shield: <><path d="M12 3l8 3v6c0 5-3.4 8-8 9-4.6-1-8-4-8-9V6l8-3Z" /><path d="M9 12l2 2 4-4" /></>,
  github: <path d="M12 2.5a9.5 9.5 0 00-3 18.5c.5.1.7-.2.7-.5v-2c-2.8.6-3.4-1.2-3.4-1.2-.4-1.1-1.1-1.4-1.1-1.4-.9-.6.1-.6.1-.6 1 .1 1.5 1 1.5 1 .9 1.5 2.3 1.1 2.9.8.1-.6.4-1.1.7-1.4-2.2-.2-4.5-1.1-4.5-4.8 0-1.1.4-2 1-2.7-.1-.2-.4-1.2.1-2.6 0 0 .8-.3 2.7 1a9.4 9.4 0 015 0c1.9-1.3 2.7-1 2.7-1 .5 1.4.2 2.4.1 2.6.6.7 1 1.6 1 2.7 0 3.7-2.3 4.6-4.5 4.8.4.3.7.9.7 1.9v2.7c0 .3.2.6.7.5a9.5 9.5 0 00-3-18.5Z" />,
  x: <path d="M4 4l6.8 8.6L4.5 20h2l5.4-6.4L16.5 20H20l-7.1-9L19.5 4h-2l-5 6L8.5 4H4Z" />,
  linkedin: <><rect x="4" y="4" width="16" height="16" rx="2" /><path d="M8.5 10.5V17" /><circle cx="8.5" cy="7.6" r=".9" fill="currentColor" stroke="none" /><path d="M12 17v-3.5c0-1.6 3-1.8 3 0V17" /><path d="M12 10.5V17" /></>,
  instagram: <><rect x="3.5" y="3.5" width="17" height="17" rx="4.5" /><circle cx="12" cy="12" r="4" /><circle cx="17" cy="7" r="1" fill="currentColor" stroke="none" /></>,
  dribbble: <><circle cx="12" cy="12" r="9" /><path d="M5.5 6.5c4 3 8 4.5 13 3.5" /><path d="M3.5 13c5-1 9 .5 12 6" /><path d="M9 3.6c3 4 4.5 8 3.5 14" /></>,
}

export default function Icon({ name, size = 20, className = '', strokeWidth = 1.5, ...rest }) {
  return (
    <svg
      className={`icon ${className}`}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...rest}
    >
      {paths[name] ?? paths.plus}
    </svg>
  )
}

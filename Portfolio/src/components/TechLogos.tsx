import React from "react";

interface TechLogoProps {
  name: string;
  className?: string;
}

export function TechLogo({ name, className = "w-6 h-6" }: TechLogoProps) {
  const normalized = name.toLowerCase().replace(/[\s._-]/g, "");

  switch (normalized) {
    case "dart":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none">
          <path d="M4.09 3.56L9.67 1.5 18.3 8.35l3.8 9.38-2.6 4.77H13.6L4.09 13V3.56z" fill="#0175C2" />
          <path d="M13.6 22.5L22.1 17.73 18.3 8.35 13.6 22.5z" fill="#02569B" />
          <path d="M4.09 3.56L18.3 8.35 9.67 1.5 4.09 3.56z" fill="#29B6F6" />
          <path d="M4.09 13l9.51 9.5 5.9-4.77-5.9-4.73H4.09z" fill="#01579B" />
          <path d="M4.09 3.56v9.44l9.51-5.32L4.09 3.56z" fill="#00B0FF" />
          <path d="M4.09 13l9.51 9.5V13H4.09z" fill="#40C4FF" />
        </svg>
      );

    case "flutter":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none">
          <path d="M14.28 2.05L3.5 12.83l3.29 3.29L20.86 2.05h-6.58z" fill="#42A5F5" />
          <path d="M14.24 10.3l-5.69 5.69 3.29 3.29 5.69-5.69-3.29-3.29z" fill="#0D47A1" />
          <path d="M11.84 19.28L14.28 21.72h6.58l-5.72-5.73-3.3 3.29z" fill="#42A5F5" />
          <path d="M14.28 15.99l3.29-3.29-3.29-3.29-3.29 3.29 3.29 3.29z" fill="#01579B" />
        </svg>
      );

    case "java":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none">
          <path
            d="M8.7 18.15c0 0-1.04.14-.62.83.5 1 .98.42 2.7.21 1.73-.2 2.6-.83 2.6-.83s-.83.42-2.08.52c-1.46.1-2.6-.73-2.6-.73zm-.42-2.18s-1.14.31-.41 1.04c.83.83 1.66.52 3.85.21 2.08-.31 3.22-1.15 3.22-1.15s-.93.52-2.5.73c-1.76.21-4.16-.83-4.16-.83zm4.58-5.3c.73.83-.2 1.66-.2 1.66s1.66-.83 1.04-1.87c-.62-1.04-2.08-1.56-3.43-3.02 0 0 .31 1.15 2.59 3.23zm3.75 5.52c1.98-.94 1.15-2.08.31-1.98-.31.04-.42.06-.42.06s.21-.31.62-.31c.83 0 1.66.94.1 2.29-1.35 1.15-3.33 1.35-3.33 1.35s1.77-.42 2.72-1.41zM6.62 20.33s-.94.42.42.73c1.66.42 4.68.42 7.7 0 1.25-.2 2.7-.62 2.7-.62s-.94.31-2.29.52c-3.54.52-7.29.31-8.53-.63zm7.08-12.7c.62.73-.2 1.56-.2 1.56s1.56-.73 1.04-1.77c-.52-1.04-1.87-1.46-3.12-2.91 0 0 .31 1.14 2.28 3.12zM5.58 22c2.81.42 6.56.52 10.3 0 1.25-.2 2.29-.52 2.29-.52s-.83.31-2.08.52c-3.64.52-7.8.42-10.51 0z"
            fill="#EA2D2E"
          />
          <path
            d="M14.6 3.12s1.46 1.46-1.35 3.75c-2.29 1.87-1.04 3.02-.31 4.27-1.15-1.25-1.98-2.39-1.25-3.54 1.04-1.56 3.23-2.6 2.91-4.48z"
            fill="#5382A1"
          />
        </svg>
      );

    case "kotlin":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none">
          <defs>
            <linearGradient id="kotlin-grad" x1="22.5" y1="1.5" x2="1.5" y2="22.5" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#C711E1" />
              <stop offset="50%" stopColor="#7F52FF" />
              <stop offset="100%" stopColor="#E44857" />
            </linearGradient>
          </defs>
          <path d="M22.5 1.5H1.5v21h21L12 12l10.5-10.5z" fill="url(#kotlin-grad)" />
        </svg>
      );

    case "javascript":
    case "js":
      return (
        <svg viewBox="0 0 24 24" className={className}>
          <rect width="24" height="24" rx="4" fill="#F7DF1E" />
          <path
            d="M6.5 18.2c.7.4 1.6.7 2.6.7 1.4 0 2.3-.7 2.3-1.8v-6.9h-1.8v6.8c0 .7-.4 1-1.1 1-.5 0-1-.2-1.3-.4l-.7.6zm8.2-.1c.9.5 2 .8 3.1.8 1.9 0 3-1 3-2.5 0-1.4-.8-2.2-2.3-2.8l-.8-.3c-.9-.4-1.3-.8-1.3-1.4 0-.7.6-1.2 1.6-1.2.9 0 1.6.3 2.1.6l.6-.7c-.6-.4-1.4-.7-2.6-.7-1.8 0-2.8 1-2.8 2.3 0 1.3.8 2.1 2.2 2.7l.8.3c1 .4 1.4.9 1.4 1.6 0 .8-.7 1.4-1.8 1.4-1.1 0-1.9-.4-2.5-.8l-.5.7z"
            fill="#000000"
          />
        </svg>
      );

    case "typescript":
    case "ts":
      return (
        <svg viewBox="0 0 24 24" className={className}>
          <rect width="24" height="24" rx="4" fill="#3178C6" />
          <path
            d="M13.5 11.2h-3v7.3H8.7v-7.3H5.7v-1.6h7.8v1.6zm2.3 7.5c-1 0-1.9-.4-2.4-.9l.9-1.2c.4.4 1 .7 1.6.7.7 0 1.1-.3 1.1-.8 0-.5-.4-.7-1.3-1.1-1.4-.5-2.2-1.1-2.2-2.2 0-1.4 1.1-2.3 2.7-2.3 1 0 1.7.3 2.2.7l-.8 1.2c-.4-.3-.9-.5-1.4-.5-.6 0-1 .3-1 .7 0 .4.3.6 1.2 1 1.5.5 2.3 1.2 2.3 2.3 0 1.5-1.1 2.4-2.9 2.4z"
            fill="#FFFFFF"
          />
        </svg>
      );

    case "reactnative":
    case "react":
      return (
        <svg viewBox="-11.5 -10.23174 23 20.46348" className={className}>
          <circle cx="0" cy="0" r="2.05" fill="#61DAFB" />
          <g stroke="#61DAFB" strokeWidth="1" fill="none">
            <ellipse rx="11" ry="4.2" />
            <ellipse rx="11" ry="4.2" transform="rotate(60)" />
            <ellipse rx="11" ry="4.2" transform="rotate(120)" />
          </g>
        </svg>
      );

    case "androidsdk":
    case "android":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="#3DDC84">
          <path d="M5.5 9.5a1 1 0 011-1h11a1 1 0 011 1V17a1 1 0 01-1 1H6.5a1 1 0 01-1-1V9.5zM7.2 6.4L5.6 3.6a.5.5 0 01.87-.5l1.66 2.9A7.95 7.95 0 0112 5.5c1.33 0 2.56.32 3.65.88l1.66-2.9a.5.5 0 01.87.5l-1.6 2.82A7.8 7.8 0 0119.5 9.5H4.5c0-1.22.37-2.35 1-3.3l1.7.2zm2.3 4.6a1 1 0 100-2 1 1 0 000 2zm5 0a1 1 0 100-2 1 1 0 000 2zM3 10.5a1 1 0 011-1h.5v6.5H4a1 1 0 01-1-1v-4.5zm16.5 0a1 1 0 011-1h.5v6.5H20a1 1 0 01-1-1v-4.5zM8 18.5v2.5a1 1 0 002 0v-2.5H8zm6 0v2.5a1 1 0 002 0v-2.5h-2z" />
        </svg>
      );

    case "firebase":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none">
          <path
            d="M4.3 16.4l2.5-14.7a.8.8 0 011.5-.2l3.4 6.4-7.4 8.5z"
            fill="#FFA000"
          />
          <path
            d="M14.7 9.8l1.7-3.3a.8.8 0 011.4 0l3.9 9.9-7-6.6z"
            fill="#F57C00"
          />
          <path
            d="M4.3 16.4l8.3 4.7a1.3 1.3 0 001.2 0l7.9-4.7-4.9-12.4a.8.8 0 00-1.4 0l-1.7 3.3-4.8 9.1-4.6-9.1z"
            fill="#FFCA28"
          />
        </svg>
      );

    case "nodejs":
    case "node":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none">
          <path
            d="M12 2l9 5.2v10.4l-9 5.2-9-5.2V7.2L12 2z"
            fill="#339933"
          />
          <path
            d="M12 4.4L5.3 8.3v7.8L12 20l6.7-3.9V8.3L12 4.4zm3.6 10.5c-.7.5-1.6.8-2.6.8-1.8 0-3-1-3-2.6 0-1.5 1-2.4 2.6-2.8l1.3-.3v-.8c0-.6-.4-1-1.2-1-.7 0-1.3.2-1.8.6l-.6-.8c.7-.5 1.6-.8 2.5-.8 1.5 0 2.4.8 2.4 2v3.7c0 .8.2 1.1.4 1.3v.6c-.3.1-.7.2-1 .2-.6 0-.9-.3-1-.9zm-1.3-1.6c-.9.2-1.3.6-1.3 1.2 0 .6.4 1 1.2 1 .7 0 1.2-.4 1.4-.9v-1.3h-1.3z"
            fill="#FFFFFF"
          />
        </svg>
      );

    case "mongodb":
    case "mongo":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none">
          <path
            d="M12 22s-6-3.8-6-10.2C6 6.8 9.5 3.5 12 2c2.5 1.5 6 4.8 6 9.8 0 6.4-6 10.2-6 10.2z"
            fill="#47A248"
          />
          <path
            d="M12 2c-.1 0-.2.1-.3.1C9.4 3.6 6 6.9 6 11.8 6 18.2 12 22 12 22v-20z"
            fill="#499D4A"
          />
          <path
            d="M12 22s-.3-.4-.6-.8C10.7 20 10 18.5 10 16.5c0-3 1.4-5.2 2-6.5v12z"
            fill="#FFFFFF"
            opacity="0.3"
          />
        </svg>
      );

    case "restapis":
    case "restapi":
    case "api":
    case "postman":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none">
          <rect width="24" height="24" rx="5" fill="#FF6C37" />
          <path
            d="M6 14.5a2.5 2.5 0 012.5-2.5h7a2.5 2.5 0 012.5 2.5V17a1 1 0 01-1 1H7a1 1 0 01-1-1v-2.5z"
            fill="#FFFFFF"
          />
          <path
            d="M12 5.5a3.5 3.5 0 00-3.5 3.5v1h7v-1a3.5 3.5 0 00-3.5-3.5zm-1.5 8h3v1.5h-3V13.5z"
            fill="#FFFFFF"
          />
          <circle cx="9" cy="8" r="1" fill="#FF6C37" />
          <circle cx="15" cy="8" r="1" fill="#FF6C37" />
        </svg>
      );

    case "git":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none">
          <path
            d="M21.6 10.9L13.1 2.4a1.8 1.8 0 00-2.5 0L8.4 4.6l3.2 3.2a2.1 2.1 0 012.4 2.4l3.1 3.1a2.1 2.1 0 11-1.3 1.3l-2.9-2.9v4.2a2.1 2.1 0 11-1.8 0v-4.3l-2.6 2.6a1.8 1.8 0 000 2.5l8.5 8.5a1.8 1.8 0 002.5 0l8.1-8.1a1.8 1.8 0 000-2.5z"
            fill="#F05032"
          />
        </svg>
      );

    case "github":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="#181717">
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
          />
        </svg>
      );

    case "figma":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none">
          <path d="M8 24c2.2 0 4-1.8 4-4v-4H8c-2.2 0-4 1.8-4 4s1.8 4 4 4z" fill="#0ACF83" />
          <path d="M4 12c0-2.2 1.8-4 4-4h4v8H8c-2.2 0-4-1.8-4-4z" fill="#A259FF" />
          <path d="M4 4c0-2.2 1.8-4 4-4h4v8H8C5.8 8 4 6.2 4 4z" fill="#F24E1E" />
          <path d="M12 0h4c2.2 0 4 1.8 4 4s-1.8 4-4 4h-4V0z" fill="#FF7262" />
          <circle cx="16" cy="12" r="4" fill="#1ABCFE" />
        </svg>
      );

    case "vscode":
    case "visualstudiocode":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none">
          <path
            d="M17.8 2.2L6.9 8.3 3.6 5.8a1 1 0 00-1.4.3L1.1 8a1 1 0 00.3 1.4l3.7 2.6-3.7 2.6a1 1 0 00-.3 1.4l1.1 1.9a1 1 0 001.4.3l3.3-2.5 10.9 6.1a1 1 0 001.5-.9V3.1a1 1 0 00-1.5-.9z"
            fill="#007ACC"
          />
          <path
            d="M17.8 2.2a1 1 0 00-1 .1L6.9 8.3v7.4l9.9 6a1 1 0 001.5-.9V3.1a1 1 0 00-.5-.9z"
            fill="#1F8AD2"
          />
          <path
            d="M13.5 12l4.8-3.6V5.4L10.9 10l2.6 2z"
            fill="#0065A9"
          />
          <path
            d="M13.5 12l-2.6 2 7.4 4.6v-3l-4.8-3.6z"
            fill="#004E8C"
          />
        </svg>
      );

    case "androidstudio":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none">
          <circle cx="12" cy="12" r="10.5" fill="#3DDC84" />
          <path
            d="M12 5.5a6.5 6.5 0 00-5.7 3.4l2.1 1.2A4.2 4.2 0 0112 7.8c2.3 0 4.2 1.9 4.2 4.2 0 .9-.3 1.8-.8 2.5l2 1.3A6.5 6.5 0 0012 5.5z"
            fill="#2C3437"
          />
          <path
            d="M12 18.5a6.5 6.5 0 005.7-3.4l-2.1-1.2a4.2 4.2 0 01-3.6 2.3c-2.3 0-4.2-1.9-4.2-4.2 0-.9.3-1.8.8-2.5l-2-1.3A6.5 6.5 0 0012 18.5z"
            fill="#4285F4"
          />
          <circle cx="12" cy="12" r="2.5" fill="#2C3437" />
        </svg>
      );

    default:
      return (
        <svg viewBox="0 0 24 24" className={className} fill="currentColor">
          <circle cx="12" cy="12" r="9" opacity="0.2" fill="#EC4899" />
          <path
            d="M9 16.2L4.8 12l-1.4 1.4L9 19 21 7l-1.4-1.4L9 16.2z"
            fill="#EC4899"
          />
        </svg>
      );
  }
}

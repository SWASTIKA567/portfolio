import React from "react";
import firebaseImg from "@/assets/firebase.png";
import mongodbImg from "@/assets/mongodb.png";
import flutterImg from "@/assets/flutter.png";
import vscodeImg from "@/assets/vscode.png";
import postmanImg from "@/assets/postman.png";

interface TechLogoProps {
  name: string;
  className?: string;
}

export function TechLogo({ name, className = "w-6 h-6" }: TechLogoProps) {
  const normalized = name.toLowerCase().replace(/[\s._-]/g, "");

  switch (normalized) {
    case "dart":
      return (
        <svg viewBox="0 0 256 256" className={className} fill="none">
          <path d="M48.16 33.37L128 3.5l104.14 83.05 4.36 108.82-35.1 48.63h-73.4L48.16 142.1V33.37z" fill="#0175C2" />
          <path d="M128 244l99.5-54.8-43.64-106.15L128 244z" fill="#02569B" />
          <path d="M48.16 33.37l135.7 49.68-55.86-79.55L48.16 33.37z" fill="#29B6F6" />
          <path d="M48.16 142.1l108.9 101.9 67.58-54.8-67.58-54.27H48.16z" fill="#01579B" />
          <path d="M48.16 33.37v108.73l108.9-61-108.9-47.73z" fill="#00B0FF" />
          <path d="M48.16 142.1l108.9 101.9V142.1H48.16z" fill="#40C4FF" />
        </svg>
      );

    case "flutter":
      return (
        <img
          src={flutterImg}
          alt="Flutter"
          className={`${className} scale-110 object-contain select-none pointer-events-none drop-shadow-xs`}
          draggable={false}
        />
      );

    case "java":
      return (
        <svg viewBox="0 0 256 348" className={className} fill="none">
          <defs>
            <linearGradient id="java-blue" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#5382A1" />
              <stop offset="100%" stopColor="#1E4D6B" />
            </linearGradient>
            <linearGradient id="java-red" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#E76F00" />
              <stop offset="100%" stopColor="#EA2D2E" />
            </linearGradient>
          </defs>
          <path
            d="M87.7 289.4c0 0-23.3 3.2-13.8 18.6 11.2 22.4 22 9.4 60.5 4.7 38.8-4.5 58.2-18.6 58.2-18.6s-18.6 9.4-46.6 11.7c-32.7 2.3-58.3-16.4-58.3-16.4zm-9.4-49c0 0-25.6 7-9.2 23.3 18.6 18.6 37.3 11.7 86.3 4.7 46.6-7 72.3-25.8 72.3-25.8s-20.9 11.7-56 16.3c-39.4 4.7-93.4-18.5-93.4-18.5zm102.7-119c16.3 18.6-4.5 37.3-4.5 37.3s37.3-18.6 23.3-42c-14-23.3-46.6-35-77-67.6 0 0 7 25.8 58.2 72.3zm84.1 124c44.4-21 25.8-46.6 7-44.4-7 1-9.4 1.3-9.4 1.3s4.7-7 14-7c18.6 0 37.3 21 2.3 51.4-30.3 25.8-74.7 30.3-74.7 30.3s39.7-9.4 60.8-31.6zM41 338.4s-21 9.4 9.4 16.4c37.3 9.4 105.1 9.4 172.9 0 28-4.5 60.7-14 60.7-14s-21 7-51.4 11.7c-79.4 11.7-163.4 7-191.6-14.1zm158.8-285.1s32.7 32.7-30.3 84.1c-51.4 42-23.3 67.8-7 95.8-25.7-28-44.3-53.7-28-79.4 23.3-35 72.3-58.3 65.3-100.5zM17.7 375.8s56 9.4 135.5 0 88.7-21 88.7-21-42 9.4-88.7 11.7c-74.7 4.7-135.5 9.3-135.5 9.3z"
            fill="url(#java-red)"
          />
          <path
            d="M199.8 53.3s32.7 32.7-30.3 84.1c-51.4 42-23.3 67.8-7 95.8-25.7-28-44.3-53.7-28-79.4 23.3-35 72.3-58.3 65.3-100.5z"
            fill="url(#java-blue)"
          />
        </svg>
      );

    case "kotlin":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none">
          <defs>
            <linearGradient id="kotlin-grad-vivid" x1="24" y1="0" x2="0" y2="24" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#E44857" />
              <stop offset="35%" stopColor="#C711E1" />
              <stop offset="70%" stopColor="#7F52FF" />
              <stop offset="100%" stopColor="#0095D5" />
            </linearGradient>
          </defs>
          <path d="M24 0H0v24h24L12 12 24 0z" fill="url(#kotlin-grad-vivid)" />
        </svg>
      );

    case "javascript":
    case "js":
      return (
        <svg viewBox="0 0 256 256" className={className}>
          <rect width="256" height="256" rx="40" fill="#F7DF1E" />
          <path
            d="M67.3 216.5c11.2 6.5 24.3 10.5 38.3 10.5 22.8 0 37.5-11.4 37.5-29.3v-110.8h-29.3v109.2c0 11.2-6.5 16-17.6 16-8 0-16-3.2-20.8-6.4l-8.1 10.8zm111.4-1.6c14.6 8.1 32.5 12.1 50.4 12.1 30.9 0 48.8-16.3 48.8-40.7 0-22.8-13-35.8-37.4-45.6l-13-5.2c-14.6-5.8-21.1-13-21.1-22.8 0-11.4 9.8-19.5 26-19.5 14.6 0 26 4.9 34.1 9.8l9.8-11.4c-9.8-6.5-22.8-11.4-42.3-11.4-29.3 0-45.5 16.3-45.5 37.4 0 21.1 13 34.1 35.8 43.9l13 5.2c16.3 6.5 22.8 14.6 22.8 26 0 13-11.4 22.8-29.3 22.8-17.9 0-30.9-6.5-40.7-13l-11.5 12.4z"
            fill="#000000"
          />
        </svg>
      );

    case "typescript":
    case "ts":
      return (
        <svg viewBox="0 0 256 256" className={className}>
          <rect width="256" height="256" rx="40" fill="#3178C6" />
          <path
            d="M144.5 119.5h-48v117h-28.8v-117h-48v-25.6h124.8v25.6zm36.8 120c-16 0-30.4-6.4-38.4-14.4l14.4-19.2c6.4 6.4 16 11.2 25.6 11.2 11.2 0 17.6-4.8 17.6-12.8 0-8-6.4-11.2-20.8-17.6-22.4-8-35.2-17.6-35.2-35.2 0-22.4 17.6-36.8 43.2-36.8 16 0 27.2 4.8 35.2 11.2l-12.8 19.2c-6.4-4.8-14.4-8-22.4-8-9.6 0-16 4.8-16 11.2 0 6.4 4.8 9.6 19.2 16 24 8 36.8 19.2 36.8 36.8 0 24-17.6 38.4-46.4 38.4z"
            fill="#FFFFFF"
          />
        </svg>
      );

    case "reactnative":
    case "react":
      return (
        <svg viewBox="-115 -102.3 230 204.6" className={className} fill="none">
          <circle cx="0" cy="0" r="20.5" fill="#61DAFB" />
          <g stroke="#61DAFB" strokeWidth="10">
            <ellipse rx="110" ry="42" />
            <ellipse rx="110" ry="42" transform="rotate(60)" />
            <ellipse rx="110" ry="42" transform="rotate(120)" />
          </g>
        </svg>
      );

    case "androidsdk":
    case "android":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none">
          {/* Antennas */}
          <path
            d="M5.4 5.2L3.7 2.3a.6.6 0 011-.6l1.8 3a10.6 10.6 0 015.5-1.5c1.9 0 3.8.5 5.5 1.5l1.8-3a.6.6 0 011 .6l-1.7 2.9A10.8 10.8 0 0122 13H2a10.8 10.8 0 013.4-7.8z"
            fill="#3DDC84"
          />
          {/* Eyes */}
          <circle cx="7.5" cy="9.5" r="1.3" fill="#FFFFFF" />
          <circle cx="16.5" cy="9.5" r="1.3" fill="#FFFFFF" />
          {/* Body */}
          <path d="M3 15h18v5.5a2.5 2.5 0 01-2.5 2.5h-13A2.5 2.5 0 013 20.5V15z" fill="#3DDC84" />
        </svg>
      );

    case "firebase":
      return (
        <img
          src={firebaseImg}
          alt="Firebase"
          className={`${className} object-contain select-none pointer-events-none drop-shadow-xs`}
          draggable={false}
        />
      );

    case "nodejs":
    case "node":
      return (
        <svg viewBox="0 0 256 288" className={className} fill="none">
          <path
            d="M128 0L249 70v140L128 280 7 210V70L128 0z"
            fill="#339933"
          />
          <path
            d="M128 24.8L227.5 82.2v115L128 254.6 28.5 197.2V82.2L128 24.8z"
            fill="#026E00"
            opacity="0.2"
          />
          <path
            d="M165.4 186.2c-8.5 5.3-18.1 8.5-28.8 8.5-20.3 0-33.1-11.7-33.1-29.9 0-17.1 11.7-27.7 29.9-32l14.9-3.2v-9.6c0-6.4-4.3-10.7-13.9-10.7-8.5 0-14.9 2.1-20.3 6.4l-6.4-9.6c8.5-5.3 18.1-8.5 28.8-8.5 17.1 0 27.7 9.6 27.7 23.5v42.7c0 8.5 2.1 12.8 4.3 14.9v6.4c-3.2 1.1-7.5 2.1-11.7 2.1-6.4 0-10.7-3.2-11.7-9.6zm-14.9-18.1c-10.7 2.1-14.9 7.5-14.9 13.9 0 7.5 5.3 11.7 13.9 11.7 8.5 0 13.9-4.3 16-10.7v-14.9h-15z"
            fill="#FFFFFF"
          />
        </svg>
      );

    case "mongodb":
    case "mongo":
      return (
        <img
          src={mongodbImg}
          alt="MongoDB"
          className={`${className} object-contain select-none pointer-events-none drop-shadow-xs`}
          draggable={false}
        />
      );

    case "postman":
      return (
        <img
          src={postmanImg}
          alt="Postman"
          className={`${className} object-contain select-none pointer-events-none drop-shadow-xs`}
          draggable={false}
        />
      );

    case "restapis":
    case "restapi":
    case "api":
      return (
        <svg viewBox="0 0 256 256" className={className} fill="none">
          <circle cx="128" cy="128" r="128" fill="#FF6C37" />
          <path
            d="M185.6 72.5c-3.2-4.3-9.6-5.3-13.9-2.1l-57.6 40.5-19.2-12.8c-4.3-3.2-10.7-2.1-13.9 2.1-3.2 4.3-2.1 10.7 2.1 13.9l25.6 17.1c2.1 1.1 4.3 2.1 6.4 2.1 2.1 0 4.3-.5 6.4-2.1l64-44.8c4.3-3.2 5.3-9.6 2.1-13.9z"
            fill="#FFFFFF"
          />
          <path
            d="M157.9 133.3l-27.7 40.5c-2.1 3.2-5.3 5.3-9.6 5.3H90.7c-5.3 0-9.6-4.3-9.6-9.6s4.3-9.6 9.6-9.6h25.6l22.4-32c6.4 4.3 12.8 7.5 19.2 5.4z"
            fill="#FFFFFF"
            opacity="0.9"
          />
        </svg>
      );

    case "git":
      return (
        <svg viewBox="0 0 256 256" className={className} fill="none">
          <path
            d="M240 116.3L139.7 16a23.4 23.4 0 00-33.1 0L84.3 38.3l37.3 37.3a27.7 27.7 0 0135.2 35.2l36.3 36.3a27.7 27.7 0 11-16 16l-34.1-34.1v49.1a27.7 27.7 0 11-21.3 0V128a27.7 27.7 0 01-14.9-36.3L69.3 54.4 16 107.7a23.4 23.4 0 000 33.1l100.3 100.3a23.4 23.4 0 0033.1 0l90.6-90.6a23.4 23.4 0 000-34.2z"
            fill="#F05032"
          />
        </svg>
      );

    case "github":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="#24292F">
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
        <img
          src={vscodeImg}
          alt="VS Code"
          className={`${className} object-contain select-none pointer-events-none drop-shadow-xs`}
          draggable={false}
        />
      );

    case "androidstudio":
      return (
        <svg viewBox="0 0 256 256" className={className} fill="none">
          <circle cx="128" cy="128" r="128" fill="#3DDC84" />
          <circle cx="128" cy="128" r="95" fill="#24292E" />
          <path
            d="M128 62a66 66 0 00-57.6 33.6l21.6 12a42 42 0 0136-21.6c23.2 0 42 19.2 42 42 0 9.6-3.6 18-8.4 25.2l20.4 13.2A66 66 0 00128 62z"
            fill="#4285F4"
          />
          <path
            d="M128 194a66 66 0 0057.6-33.6l-21.6-12a42 42 0 01-36 21.6c-23.2 0-42-19.2-42-42 0-9.6 3.6-18 8.4-25.2l-20.4-13.2A66 66 0 00128 194z"
            fill="#34A853"
          />
          <circle cx="128" cy="128" r="24" fill="#FFFFFF" />
        </svg>
      );

    case "getx":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none">
          <defs>
            <linearGradient id="getx-grad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#9C27B0" />
              <stop offset="100%" stopColor="#5E35B1" />
            </linearGradient>
          </defs>
          <rect width="24" height="24" rx="6" fill="url(#getx-grad)" />
          <path
            d="M7.5 7.5L12 12m0 0l4.5 4.5M12 12l4.5-4.5M12 12l-4.5 4.5"
            stroke="#FFFFFF"
            strokeWidth="2.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case "riverpod":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none">
          <defs>
            <linearGradient id="riverpod-grad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#027DFD" />
              <stop offset="100%" stopColor="#00569E" />
            </linearGradient>
          </defs>
          <path
            d="M12 2L20.5 7v10L12 22l-8.5-5V7L12 2z"
            fill="url(#riverpod-grad)"
          />
          <path
            d="M7.5 10.5c1.5-1.5 3-1.5 4.5 0s3 1.5 4.5 0M7.5 14c1.5-1.5 3-1.5 4.5 0s3 1.5 4.5 0"
            stroke="#FFFFFF"
            strokeWidth="1.9"
            strokeLinecap="round"
          />
        </svg>
      );

    case "expressjs":
    case "express":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none">
          <rect width="24" height="24" rx="5" fill="#18181B" />
          <text
            x="12"
            y="16"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="11.5"
            fontWeight="700"
            fontFamily="Inter, system-ui, sans-serif"
            letterSpacing="-0.5"
          >
            ex
          </text>
        </svg>
      );

    default:
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none">
          <circle cx="12" cy="12" r="10" fill="#FCE7F3" />
          <path
            d="M9 16.2L4.8 12l-1.4 1.4L9 19 21 7l-1.4-1.4L9 16.2z"
            fill="#EC4899"
          />
        </svg>
      );
  }
}

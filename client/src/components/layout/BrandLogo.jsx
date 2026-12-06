import { useId } from 'react';
import { Link } from 'react-router-dom';
import './BrandLogo.css';

export function BrandLogo({ className = '' }) {
  const uid = useId();
  const pillarId = `${uid}-pillar`;
  const frameId = `${uid}-frame`;
  const orbitId = `${uid}-orbit`;
  const silhouetteId = `${uid}-silhouette`;
  const accentAId = `${uid}-accent-a`;

  return (
    <Link
      to="/"
      className={`brand-logo brand-logo-home ${className}`.trim()}
      aria-label="INTERVEXA Home"
    >
      <svg
        className="brand-home-emblem"
        viewBox="0 0 88 72"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <defs>
          <linearGradient
            id={pillarId}
            x1="18"
            y1="8"
            x2="34"
            y2="64"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#e9d5ff" />
            <stop offset="35%" stopColor="#a855f7" />
            <stop offset="100%" stopColor="#6d28d9" />
          </linearGradient>
          <linearGradient
            id={frameId}
            x1="20"
            y1="10"
            x2="68"
            y2="54"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#f3e8ff" />
            <stop offset="45%" stopColor="#a855f7" />
            <stop offset="100%" stopColor="#6366f1" />
          </linearGradient>
          <linearGradient
            id={orbitId}
            x1="8"
            y1="52"
            x2="76"
            y2="20"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#d8b4fe" />
            <stop offset="50%" stopColor="#8b5cf6" />
            <stop offset="100%" stopColor="#c4b5fd" />
          </linearGradient>
          <linearGradient
            id={silhouetteId}
            x1="36"
            y1="26"
            x2="50"
            y2="48"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="100%" stopColor="#ddd6fe" />
          </linearGradient>
        </defs>

        {/* Play triangle inner dark backdrop */}
        <path
          d="M25 14.5L62.5 36L25 57.5V14.5Z"
          fill="rgba(12, 10, 32, 0.72)"
        />

        {/* Left 3D rounded pillar */}
        <path
          d="M20 13.5C20 10.1 23.7 8 26.6 9.8L31.5 12.8V59.2L22.5 64.6C21.1 65.4 20 64.4 20 62.8V13.5Z"
          fill={`url(#${pillarId})`}
        />

        {/* Outer play-button frame */}
        <path
          d="M23.5 12.2C25.3 9.7 28.7 9.4 31.4 11L64.8 30.8C68.6 33.1 68.6 38.6 64.8 40.9L31.4 60.7C29 62.1 26 60.4 26 57.6V53.6L57.5 35.8L29.5 19.2L23.5 12.2Z"
          fill={`url(#${frameId})`}
        />

        {/* Candidate silhouette inside emblem */}
        <circle cx="43.5" cy="30.8" r="4.3" fill={`url(#${silhouetteId})`} />
        <path
          d="M35.5 44.8C35.5 40.3 38.9 37.8 43.5 37.8C48.1 37.8 51.5 40.3 51.5 44.8V47.2H35.5V44.8Z"
          fill={`url(#${silhouetteId})`}
        />
        <path
          d="M42.6 38.3H44.4L44.9 43.3L43.5 45.1L42.1 43.3L42.6 38.3Z"
          fill="#6d28d9"
        />

        {/* Orbital swoosh ring */}
        <path
          d="M14.5 38.5C9.2 44.2 8.2 49.7 12.5 52.8C19.8 58 40.2 52.6 58.2 40.8C70.6 32.6 77.6 23.6 74.8 18.8C73.1 15.9 68.8 15.1 63.2 16.2C67.4 16.3 70.1 17.6 70.9 19.7C72.5 23.8 64.9 31.8 53.5 38.9C37.5 48.9 19.6 53.2 14.8 49.1C12.3 47 12.6 43 15.6 38.9L14.5 38.5Z"
          fill={`url(#${orbitId})`}
        />

        {/* Top-right 4-point star */}
        <path
          d="M68.5 6.5L70.1 11.4L75 13L70.1 14.6L68.5 19.5L66.9 14.6L62 13L66.9 11.4L68.5 6.5Z"
          fill="#f3e8ff"
        />
      </svg>

      <span className="brand-home-divider" aria-hidden="true" />

      <span className="brand-home-wordmark">
        <span className="brand-home-letters">INTERVEX</span>
        <svg
          className="brand-home-accent-a"
          viewBox="0 0 28 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <defs>
            <linearGradient
              id={accentAId}
              x1="4"
              y1="2"
              x2="24"
              y2="23"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor="#c084fc" />
              <stop offset="55%" stopColor="#8b5cf6" />
              <stop offset="100%" stopColor="#6d28d9" />
            </linearGradient>
          </defs>
          <path
            d="M11.6 1.5C12.7 0.2 14.8 0.2 15.9 1.5L27 22.5H21.2L13.75 8L6.3 22.5H0.5L11.6 1.5Z"
            fill={`url(#${accentAId})`}
          />
          <path d="M13.75 13.8L18.1 22.5H9.4L13.75 13.8Z" fill="#7c3aed" />
        </svg>
      </span>
    </Link>
  );
}

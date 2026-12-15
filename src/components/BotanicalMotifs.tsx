import React from 'react';

export function LotusCloudDivider({ className = '' }: { className?: string }) {
  return (
    <div className={`botanical-divider ${className}`.trim()} aria-hidden="true">
      <span className="botanical-divider-line" />
      <svg
        className="botanical-divider-icon"
        viewBox="0 0 64 26"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Center lotus bud & cloud swirls */}
        <path
          d="M32 3C28.8 8.2 27.6 13.4 32 19.5C36.4 13.4 35.2 8.2 32 3Z"
          stroke="currentColor"
          strokeWidth="1.35"
          strokeLinejoin="round"
        />
        <path
          d="M31.5 19.5C24.8 18.2 20.5 13.8 19.5 8.8C24.4 9.6 28.2 13.2 31.5 19.5Z"
          stroke="currentColor"
          strokeWidth="1.25"
          strokeLinejoin="round"
        />
        <path
          d="M32.5 19.5C39.2 18.2 43.5 13.8 44.5 8.8C39.6 9.6 35.8 13.2 32.5 19.5Z"
          stroke="currentColor"
          strokeWidth="1.25"
          strokeLinejoin="round"
        />
        <path
          d="M6 17.5C10.5 17.5 11.8 14.5 15.2 14.5C18 14.5 19.2 19.8 24.5 20.5"
          stroke="currentColor"
          strokeWidth="1.15"
          strokeLinecap="round"
        />
        <path
          d="M58 17.5C53.5 17.5 52.2 14.5 48.8 14.5C46 14.5 44.8 19.8 39.5 20.5"
          stroke="currentColor"
          strokeWidth="1.15"
          strokeLinecap="round"
        />
        <circle cx="32" cy="22.8" r="1.3" fill="currentColor" />
      </svg>
      <span className="botanical-divider-line" />
    </div>
  );
}

export function MocMaySeal({ label = 'MỘC MÂY' }: { label?: string }) {
  return (
    <span className="mocmay-seal" aria-hidden="true">
      <span className="mocmay-seal-inner">{label}</span>
    </span>
  );
}

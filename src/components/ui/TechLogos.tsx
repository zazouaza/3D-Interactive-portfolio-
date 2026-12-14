import React from 'react';

export const TechLogoMark: React.FC<{ id: string }> = ({ id }) => {
  switch (id) {
    case 'aws':
      return (
        <svg viewBox="0 0 64 36" className="w-12 h-7" fill="none" aria-hidden="true">
          <path
            d="M18.6 19.5L14.2 7.5H17L20.1 16.5L23.2 7.5H25.9L29 16.5L32.1 7.5H34.8L30.4 19.5H27.7L24.5 10.6L21.3 19.5H18.6Z"
            fill="currentColor"
          />
          <path
            d="M41.2 19.8C38.4 19.8 36.2 18.6 35.8 16.3H38.5C38.8 17.3 39.8 17.8 41.2 17.8C42.6 17.8 43.5 17.2 43.5 16.3C43.5 15.5 42.9 15.1 41.4 14.8L39.6 14.4C37.4 13.9 36.2 12.8 36.2 11C36.2 8.8 38.2 7.2 41 7.2C43.7 7.2 45.7 8.5 46 10.6H43.4C43.1 9.7 42.2 9.2 41 9.2C39.7 9.2 38.8 9.8 38.8 10.7C38.8 11.4 39.4 11.9 40.8 12.2L42.7 12.6C45 13.1 46.2 14.2 46.2 16C46.2 18.4 44.1 19.8 41.2 19.8Z"
            fill="currentColor"
          />
          <path
            d="M12 24.5C22.5 30.2 39.5 30.8 52 24.5"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <path
            d="M48.5 22.8L53.2 24.1L50.8 28.4"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'kubernetes':
      return (
        <svg viewBox="0 0 36 36" className="w-8 h-8" fill="none" aria-hidden="true">
          <polygon
            points="18,3 30,9.5 33,22.5 24.5,32.5 11.5,32.5 3,22.5 6,9.5"
            stroke="currentColor"
            strokeWidth="1.7"
          />
          <circle cx="18" cy="18.5" r="4.2" stroke="currentColor" strokeWidth="1.7" />
          <path
            d="M18 6V14.3M18 22.7V30.5M7.5 12.5L14.3 16.4M21.7 20.6L28.5 24.5M28.5 12.5L21.7 16.4M14.3 20.6L7.5 24.5"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
      );
    case 'postgresql':
      return (
        <svg viewBox="0 0 36 36" className="w-8 h-8" fill="none" aria-hidden="true">
          <path
            d="M25.5 13.5C25.5 8.8 22.2 6 18 6C13.8 6 10.5 8.8 10.5 13.5C10.5 17.5 12.8 20.2 14.5 22.5V29C14.5 30.1 15.4 31 16.5 31C17.6 31 18.5 30.1 18.5 29V23.5C21.8 22.8 25.5 19.2 25.5 13.5Z"
            stroke="currentColor"
            strokeWidth="1.7"
          />
          <path
            d="M10.5 13.5C8 13.5 6.5 15.5 7 18.5C7.4 20.8 9.2 21.8 11 21.2"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <path
            d="M25.5 13.5C28 13.5 29.5 15.5 29 18.5C28.6 20.8 26.8 21.8 25 21.2"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <circle cx="15" cy="12.5" r="1.1" fill="currentColor" />
          <circle cx="21" cy="12.5" r="1.1" fill="currentColor" />
        </svg>
      );
    case 'typescript':
      return (
        <svg viewBox="0 0 36 36" className="w-8 h-8" fill="none" aria-hidden="true">
          <rect
            x="4.5"
            y="4.5"
            width="27"
            height="27"
            rx="3"
            stroke="currentColor"
            strokeWidth="1.7"
          />
          <path
            d="M10 16H17.5M13.75 16V26"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <path
            d="M26 17.6C25.3 16.6 24.1 16 22.7 16C20.8 16 19.5 17 19.5 18.4C19.5 19.9 20.8 20.4 22.7 20.9C24.7 21.4 26.2 22 26.2 23.8C26.2 25.3 24.8 26.3 22.7 26.3C21 26.3 19.7 25.6 19 24.5"
            stroke="currentColor"
            strokeWidth="1.9"
            strokeLinecap="round"
          />
        </svg>
      );
    case 'docker':
      return (
        <svg viewBox="0 0 36 36" className="w-8 h-8" fill="none" aria-hidden="true">
          <rect x="8" y="14" width="4" height="3.5" stroke="currentColor" strokeWidth="1.4" />
          <rect x="13.5" y="14" width="4" height="3.5" stroke="currentColor" strokeWidth="1.4" />
          <rect x="19" y="14" width="4" height="3.5" stroke="currentColor" strokeWidth="1.4" />
          <rect x="13.5" y="9" width="4" height="3.5" stroke="currentColor" strokeWidth="1.4" />
          <rect x="19" y="9" width="4" height="3.5" stroke="currentColor" strokeWidth="1.4" />
          <path
            d="M5 19.5H27.5C28.8 17.2 30.8 16.2 32 16.8C31.8 19.5 30.2 21.2 28.5 22C27.2 25.8 23.5 28 17.5 28C10.5 28 6 24.5 5 19.5Z"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'redis':
      return (
        <svg viewBox="0 0 36 36" className="w-8 h-8" fill="none" aria-hidden="true">
          <polygon
            points="18,6 30,11.5 18,17 6,11.5"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinejoin="round"
          />
          <path
            d="M6 17.8L18 23.3L30 17.8"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M6 23.8L18 29.3L30 23.8"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'rust':
      return (
        <svg viewBox="0 0 36 36" className="w-8 h-8" fill="none" aria-hidden="true">
          <circle cx="18" cy="18" r="11.5" stroke="currentColor" strokeWidth="1.7" strokeDasharray="3 2.5" />
          <circle cx="18" cy="18" r="7.5" stroke="currentColor" strokeWidth="1.5" />
          <path
            d="M14 23V13H19.2C21.1 13 22.3 14.1 22.3 15.8C22.3 17.4 21.2 18.4 19.3 18.6L22.5 23M14 18.6H19"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'vercel':
    default:
      return (
        <svg viewBox="0 0 36 36" className="w-8 h-8" fill="none" aria-hidden="true">
          <polygon
            points="18,6 31,28 5,28"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
        </svg>
      );
  }
};

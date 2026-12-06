import React from 'react';

interface BrandLogoProps {
  className?: string;
}

/**
 * Unified PasteMagic stationery emblem: warm ink rounded square with crisp folded sheet & clean lines.
 * Identical geometry to /favicon.svg and PWA icons.
 */
export const BrandLogo: React.FC<BrandLogoProps> = ({ className = 'w-8 h-8' }) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 36 36"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <rect width="36" height="36" rx="9" fill="#1F1B16" className="dark:fill-[#EFE9DE]" />
      <path
        d="M12.5 9.5h7.5L24.5 14v12.5a1.5 1.5 0 0 1-1.5 1.5h-10.5a1.5 1.5 0 0 1-1.5-1.5V11a1.5 1.5 0 0 1 1.5-1.5Z"
        stroke="#FDFBF7"
        className="dark:stroke-[#161513]"
        strokeWidth="1.65"
        strokeLinejoin="round"
      />
      <path
        d="M20 9.5V14h4.5"
        stroke="#FDFBF7"
        className="dark:stroke-[#161513]"
        strokeWidth="1.65"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M14.5 18.5h7"
        stroke="#E07A57"
        strokeWidth="1.85"
        strokeLinecap="round"
      />
      <path
        d="M14.5 22h4.5"
        stroke="#FDFBF7"
        className="dark:stroke-[#161513]"
        strokeWidth="1.65"
        strokeLinecap="round"
      />
    </svg>
  );
};

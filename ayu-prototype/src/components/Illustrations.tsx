import React from 'react';

interface IllustrationProps {
  className?: string;
}

/**
 * Original Headspace-inspired warm geometric sun + freshness clock character.
 */
export const SunClockIllustration: React.FC<IllustrationProps> = ({ className = 'w-16 h-16' }) => (
  <svg viewBox="0 0 96 96" fill="none" className={className} aria-hidden="true">
    {/* Soft organic backdrop */}
    <circle cx="48" cy="48" r="44" fill="#FFF5CC" />
    <circle cx="74" cy="24" r="10" fill="#F8AFA6" opacity="0.65" />
    <circle cx="20" cy="72" r="8" fill="#B8D9C5" opacity="0.8" />
    {/* Warm smiling sun body */}
    <circle cx="48" cy="48" r="28" fill="#FFCE00" />
    {/* Soft rosy cheeks */}
    <circle cx="35" cy="52" r="3.5" fill="#F47B56" opacity="0.55" />
    <circle cx="61" cy="52" r="3.5" fill="#F47B56" opacity="0.55" />
    {/* Friendly eyes */}
    <path d="M37 44C38 41.8 41 41.8 42 44" stroke="#174C4F" strokeWidth="2.8" strokeLinecap="round" />
    <path d="M54 44C55 41.8 58 41.8 59 44" stroke="#174C4F" strokeWidth="2.8" strokeLinecap="round" />
    {/* Gentle smile */}
    <path d="M41 53.5C43.5 57 52.5 57 55 53.5" stroke="#174C4F" strokeWidth="2.8" strokeLinecap="round" />
    {/* Tiny leaf sprout on top */}
    <path d="M48 20C48 13 54 10 58 13C56 18 52 20 48 20Z" fill="#174C4F" />
    <path d="M48 20C47 15 43 13 40 15C42 19 45 20 48 20Z" fill="#B8D9C5" />
  </svg>
);

/**
 * Original warm food bowl / covered tray character for Donor Quick Post.
 */
export const FoodTrayIllustration: React.FC<IllustrationProps> = ({ className = 'w-20 h-20' }) => (
  <svg viewBox="0 0 112 96" fill="none" className={className} aria-hidden="true">
    <rect x="6" y="10" width="100" height="76" rx="34" fill="#FDECE6" />
    <circle cx="92" cy="22" r="10" fill="#FFCE00" opacity="0.85" />
    <circle cx="22" cy="70" r="7" fill="#B8D9C5" />
    {/* Gentle steam curves */}
    <path d="M42 29C40 24 44 21 42 16" stroke="#F47B56" strokeWidth="2.6" strokeLinecap="round" />
    <path d="M56 26C54 21 58 18 56 13" stroke="#F47B56" strokeWidth="2.6" strokeLinecap="round" />
    <path d="M70 29C68 24 72 21 70 16" stroke="#F47B56" strokeWidth="2.6" strokeLinecap="round" />
    {/* Warm dome lid / bowl */}
    <path d="M24 54C24 40 38 34 56 34C74 34 88 40 88 54H24Z" fill="#F47B56" />
    <rect x="20" y="54" width="72" height="10" rx="5" fill="#174C4F" />
    <path d="M30 64H82C80 73 70 78 56 78C42 78 32 73 30 64Z" fill="#FFCE00" />
    {/* Smiling face on dome */}
    <circle cx="46" cy="45" r="2.2" fill="#FFFFFF" />
    <circle cx="66" cy="45" r="2.2" fill="#FFFFFF" />
    <path d="M51 48.5C53.2 51 58.8 51 61 48.5" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" />
  </svg>
);

/**
 * Original friendly safety shield character for Halal & Allergen check step.
 */
export const SafetyShieldIllustration: React.FC<IllustrationProps> = ({ className = 'w-16 h-16' }) => (
  <svg viewBox="0 0 96 96" fill="none" className={className} aria-hidden="true">
    <circle cx="48" cy="48" r="42" fill="#E9F5EE" />
    <circle cx="76" cy="70" r="9" fill="#FFCE00" opacity="0.8" />
    <circle cx="20" cy="26" r="7" fill="#F8AFA6" opacity="0.8" />
    {/* Rounded friendly shield */}
    <path
      d="M48 18L73 27V48C73 63 62 73 48 79C34 73 23 63 23 48V27L48 18Z"
      fill="#174C4F"
    />
    {/* Inner soft green highlight */}
    <path
      d="M48 25L66 31.5V48C66 59 58 67 48 71.5C38 67 30 59 30 48V31.5L48 25Z"
      fill="#B8D9C5"
    />
    {/* Friendly check */}
    <path
      d="M39 48.5L45.5 55L58 41.5"
      stroke="#174C4F"
      strokeWidth="4.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

/**
 * Original cheerful scooter/route illustration for Volunteer feed & empty states.
 */
export const ScooterHeroIllustration: React.FC<IllustrationProps> = ({ className = 'w-16 h-16' }) => (
  <svg viewBox="0 0 96 96" fill="none" className={className} aria-hidden="true">
    <circle cx="48" cy="48" r="42" fill="#E6E9FF" />
    <circle cx="74" cy="26" r="11" fill="#FFCE00" />
    {/* Road pill */}
    <rect x="18" y="68" width="60" height="6" rx="3" fill="#B8D9C5" />
    {/* Friendly insulated box on back */}
    <rect x="24" y="34" width="22" height="18" rx="6" fill="#F47B56" />
    <circle cx="31" cy="42" r="1.6" fill="#FFFFFF" />
    <circle cx="39" cy="42" r="1.6" fill="#FFFFFF" />
    <path d="M32 46C33.5 47.6 36.5 47.6 38 46" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" />
    {/* Scooter body */}
    <path d="M26 56H54L62 42H70" stroke="#174C4F" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M30 52H52L58 62H30V52Z" fill="#174C4F" />
    {/* Wheels */}
    <circle cx="32" cy="64" r="7" fill="#174C4F" />
    <circle cx="32" cy="64" r="3" fill="#FFCE00" />
    <circle cx="64" cy="64" r="7" fill="#174C4F" />
    <circle cx="64" cy="64" r="3" fill="#FFCE00" />
  </svg>
);

/**
 * Original joyful sunburst + leaf celebration for Impact Ledger & Success states.
 */
export const ImpactCelebrationIllustration: React.FC<IllustrationProps> = ({
  className = 'w-16 h-16',
}) => (
  <svg viewBox="0 0 96 96" fill="none" className={className} aria-hidden="true">
    <circle cx="48" cy="48" r="42" fill="#FFF5CC" />
    <circle cx="22" cy="28" r="7" fill="#F8AFA6" />
    <circle cx="76" cy="30" r="6" fill="#B8D9C5" />
    <circle cx="75" cy="70" r="8" fill="#E6E9FF" />
    {/* Warm coral center medal */}
    <circle cx="48" cy="50" r="24" fill="#F47B56" />
    <circle cx="48" cy="50" r="17" fill="#FFCE00" />
    {/* Happy face */}
    <path d="M40 48C41 46 43.5 46 44.5 48" stroke="#174C4F" strokeWidth="2.6" strokeLinecap="round" />
    <path d="M51.5 48C52.5 46 55 46 56 48" stroke="#174C4F" strokeWidth="2.6" strokeLinecap="round" />
    <path d="M43 54C45.2 57 50.8 57 53 54" stroke="#174C4F" strokeWidth="2.6" strokeLinecap="round" />
    {/* Crown / sprout */}
    <path d="M48 22L52 14L56 22" stroke="#174C4F" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M38 24L35 17" stroke="#F47B56" strokeWidth="3" strokeLinecap="round" />
    <path d="M58 24L61 17" stroke="#F47B56" strokeWidth="3" strokeLinecap="round" />
  </svg>
);

/**
 * Original warm AYU brand emblem (sun + leaf) for header.
 */
export const AyuLogoMark: React.FC<IllustrationProps> = ({ className = 'w-8 h-8' }) => (
  <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
    <circle cx="20" cy="20" r="18" fill="#FFCE00" />
    <circle cx="20" cy="22" r="11" fill="#F47B56" />
    <path d="M20 22C20 14 27 10 31 13C29 19 25 22 20 22Z" fill="#174C4F" />
    <path d="M20 22C19 16 14 13 10 15C12 20 16 22 20 22Z" fill="#B8D9C5" />
    <circle cx="16.5" cy="25" r="1.4" fill="#FFFFFF" />
    <circle cx="23.5" cy="25" r="1.4" fill="#FFFFFF" />
    <path d="M17.5 28C18.8 29.5 21.2 29.5 22.5 28" stroke="#FFFFFF" strokeWidth="1.6" strokeLinecap="round" />
  </svg>
);

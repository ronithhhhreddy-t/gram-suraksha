import React from "react";

export const HeroSafetyIllustration: React.FC<{ className?: string }> = ({ className = "" }) => (
  <svg
    viewBox="0 0 480 380"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    role="img"
    aria-label="Digital Safety Shield protecting rural family and smartphone"
  >
    {/* Soft warm background circle */}
    <circle cx="240" cy="190" r="165" fill="#E9EFEA" />
    <circle cx="240" cy="190" r="130" fill="#FAF8F4" stroke="#CBE0D0" strokeWidth="2" strokeDasharray="6 6" />

    {/* Village horizon silhouette */}
    <path
      d="M70 282C110 264 160 272 205 268C250 264 315 256 410 282H70Z"
      fill="#D8E5DC"
    />
    {/* Subtle rural home */}
    <path d="M98 272V242L122 224L146 242V272H98Z" fill="#B7D1BE" />
    <rect x="115" y="252" width="14" height="20" rx="2" fill="#1B4332" opacity="0.55" />
    {/* Coconut / Palm tree accent */}
    <path d="M368 272C368 242 374 218 378 202" stroke="#2D6A4F" strokeWidth="5" strokeLinecap="round" />
    <path d="M378 202C360 194 348 202 344 210" stroke="#2D6A4F" strokeWidth="4" strokeLinecap="round" />
    <path d="M378 202C395 194 408 202 412 212" stroke="#2D6A4F" strokeWidth="4" strokeLinecap="round" />
    <path d="M378 202C374 184 388 176 398 182" stroke="#2D6A4F" strokeWidth="4" strokeLinecap="round" />

    {/* Smartphone frame */}
    <rect x="165" y="68" width="150" height="252" rx="24" fill="#0F172A" />
    <rect x="174" y="80" width="132" height="228" rx="16" fill="#FFFFFF" />
    <rect x="218" y="73" width="44" height="5" rx="2.5" fill="#334155" />

    {/* Phone screen content */}
    <rect x="186" y="96" width="108" height="44" rx="10" fill="#1B4332" />
    <circle cx="204" cy="118" r="10" fill="#D97706" />
    <path d="M200 118L203 121L209 115" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    <rect x="222" y="109" width="60" height="6" rx="3" fill="#FFFFFF" opacity="0.9" />
    <rect x="222" y="121" width="42" height="5" rx="2.5" fill="#CBE0D0" />

    {/* UPI / OTP Safe Alert Cards inside phone */}
    <rect x="186" y="152" width="108" height="42" rx="10" fill="#F2EEE5" />
    <rect x="196" y="162" width="22" height="22" rx="6" fill="#2D6A4F" />
    <path d="M203 173L206 176L212 169" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    <rect x="226" y="164" width="56" height="6" rx="3" fill="#1B4332" />
    <rect x="226" y="175" width="40" height="5" rx="2.5" fill="#64748B" />

    <rect x="186" y="204" width="108" height="42" rx="10" fill="#FEF3C7" />
    <circle cx="207" cy="225" r="10" fill="#D97706" />
    <text x="207" y="229" textAnchor="middle" fill="#FFFFFF" fontSize="12" fontWeight="bold">!</text>
    <rect x="226" y="216" width="56" height="6" rx="3" fill="#92400E" />
    <rect x="226" y="227" width="44" height="5" rx="2.5" fill="#B45309" opacity="0.7" />

    {/* Emergency call pill inside phone */}
    <rect x="196" y="260" width="88" height="28" rx="14" fill="#EA580C" />
    <text x="240" y="278" textAnchor="middle" fill="#FFFFFF" fontSize="12" fontWeight="bold">
      1930 HELP
    </text>

    {/* Large protective green & gold shield overlapping right side */}
    <path
      d="M326 112L376 132V178C376 212 354 240 326 254C298 240 276 212 276 178V132L326 112Z"
      fill="#1B4332"
      stroke="#FAF8F4"
      strokeWidth="5"
    />
    <path
      d="M312 182L322 192L343 168"
      stroke="#F59E0B"
      strokeWidth="6"
      strokeLinecap="round"
      strokeLinejoin="round"
    />

    {/* Floating safety badge on left */}
    <rect x="78" y="128" width="102" height="48" rx="14" fill="#FFFFFF" stroke="#E5DFD3" strokeWidth="2" />
    <circle cx="101" cy="152" r="12" fill="#E9EFEA" />
    <path d="M96 152L100 156L107 148" stroke="#1B4332" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
    <text x="120" y="149" fill="#0F172A" fontSize="11" fontWeight="700">OTP SAFE</text>
    <text x="120" y="163" fill="#475569" fontSize="9.5">Never Share</text>
  </svg>
);

export const CommunityVillageBadge: React.FC<{ className?: string }> = ({ className = "" }) => (
  <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
    <circle cx="32" cy="32" r="30" fill="#1B4332" />
    <path d="M32 14L48 21V33C48 43 41 50 32 54C23 50 16 43 16 33V21L32 14Z" fill="#2D6A4F" stroke="#FBBF24" strokeWidth="2" />
    <path d="M25 33L30 38L40 27" stroke="#FFFFFF" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

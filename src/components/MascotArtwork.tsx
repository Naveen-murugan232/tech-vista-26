import React, { useState } from 'react';
import { TopicItem } from '../data/eventData';

interface MascotImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
}

export const MascotImage: React.FC<MascotImageProps> = ({
  src,
  alt,
  className = '',
  fallbackTitle = 'TECH VISTA ’26 AI Mascot',
}) => {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center rounded-3xl bg-gradient-to-br from-[#FAF5FF] via-[#E9D5FF]/60 to-[#FBCFE8]/60 border border-purple-200 p-8 text-center ${className}`}
      >
        <NavbarMascotSVG className="w-20 h-20 mb-3" />
        <p className="font-display font-semibold text-sm text-[#32104F]">{fallbackTitle}</p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
      loading="lazy"
    />
  );
};

export const NavbarMascotSVG: React.FC<{ className?: string }> = ({ className = 'w-9 h-9' }) => (
  <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
    <defs>
      <linearGradient id="navHeadGrad" x1="10" y1="8" x2="54" y2="56" gradientUnits="userSpaceOnUse">
        <stop stopColor="#9333EA" />
        <stop offset="1" stopColor="#7B2CBF" />
      </linearGradient>
      <linearGradient id="navPinkGrad" x1="16" y1="4" x2="48" y2="52" gradientUnits="userSpaceOnUse">
        <stop stopColor="#FBCFE8" />
        <stop offset="1" stopColor="#EC4899" />
      </linearGradient>
    </defs>
    {/* Antenna */}
    <line x1="32" y1="15" x2="32" y2="8" stroke="#7B2CBF" strokeWidth="3" strokeLinecap="round" />
    <circle cx="32" cy="6.5" r="3.5" fill="url(#navPinkGrad)" />
    {/* Ears */}
    <rect x="7" y="25" width="7" height="14" rx="3.5" fill="url(#navPinkGrad)" />
    <rect x="50" y="25" width="7" height="14" rx="3.5" fill="url(#navPinkGrad)" />
    {/* Head */}
    <rect x="12" y="14" width="40" height="34" rx="15" fill="url(#navHeadGrad)" />
    {/* Top Pink Cap */}
    <path d="M23 14.5C26 13.5 38 13.5 41 14.5C39.5 17 24.5 17 23 14.5Z" fill="#FBCFE8" />
    {/* Dark Visor */}
    <rect x="17" y="20" width="30" height="21" rx="9" fill="#1F0B36" />
    {/* Happy Eyes */}
    <path d="M22.5 29C23.5 26.8 26.5 26.8 27.5 29" stroke="#7DD3FC" strokeWidth="2.8" strokeLinecap="round" />
    <path d="M36.5 29C37.5 26.8 40.5 26.8 41.5 29" stroke="#7DD3FC" strokeWidth="2.8" strokeLinecap="round" />
    {/* Smile */}
    <path d="M28.5 34.2C30.2 36.2 33.8 36.2 35.5 34.2" stroke="#7DD3FC" strokeWidth="2.4" strokeLinecap="round" />
    {/* Body hint */}
    <path d="M20 49C20 46 44 46 44 49V55C44 57.5 40 59 32 59C24 59 20 57.5 20 55V49Z" fill="url(#navPinkGrad)" />
  </svg>
);

export const RobotDataAnalysisSVG: React.FC<{ className?: string }> = ({ className = 'w-64 h-64' }) => (
  <svg viewBox="0 0 280 260" fill="none" className={className} role="img" aria-label="AI mascot robot analysing digital data">
    <defs>
      <linearGradient id="pgCardBg" x1="18" y1="18" x2="262" y2="242" gradientUnits="userSpaceOnUse">
        <stop stopColor="#32104F" />
        <stop offset="1" stopColor="#7B2CBF" />
      </linearGradient>
      <linearGradient id="pgRobotBody" x1="90" y1="60" x2="180" y2="210" gradientUnits="userSpaceOnUse">
        <stop stopColor="#9333EA" />
        <stop offset="1" stopColor="#6B21A8" />
      </linearGradient>
      <linearGradient id="pgPink" x1="0" y1="0" x2="1" y2="1">
        <stop stopColor="#FBCFE8" />
        <stop offset="1" stopColor="#EC4899" />
      </linearGradient>
    </defs>
    {/* Holographic Data Panel */}
    <rect x="20" y="24" width="125" height="94" rx="16" fill="url(#pgCardBg)" opacity="0.92" />
    <rect x="20" y="24" width="125" height="94" rx="16" stroke="#FBCFE8" strokeOpacity="0.45" strokeWidth="1.5" />
    {/* Chart Bars */}
    <rect x="38" y="76" width="14" height="26" rx="5" fill="#FBCFE8" />
    <rect x="60" y="60" width="14" height="42" rx="5" fill="#EC4899" />
    <rect x="82" y="48" width="14" height="54" rx="5" fill="#C026D3" />
    <rect x="104" y="66" width="14" height="36" rx="5" fill="#E9D5FF" />
    <path d="M38 62L66 48L89 38L114 52" stroke="#7DD3FC" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
    <circle cx="89" cy="38" r="4" fill="#7DD3FC" />

    {/* Floating Neural Node */}
    <circle cx="232" cy="58" r="24" fill="#FAF5FF" stroke="#E9D5FF" strokeWidth="2" />
    <circle cx="232" cy="58" r="7" fill="#EC4899" />
    <circle cx="218" cy="48" r="3.5" fill="#7B2CBF" />
    <circle cx="246" cy="48" r="3.5" fill="#7B2CBF" />
    <circle cx="232" cy="74" r="3.5" fill="#7B2CBF" />
    <line x1="232" y1="58" x2="218" y2="48" stroke="#9333EA" strokeWidth="1.8" />
    <line x1="232" y1="58" x2="246" y2="48" stroke="#9333EA" strokeWidth="1.8" />
    <line x1="232" y1="58" x2="232" y2="74" stroke="#9333EA" strokeWidth="1.8" />

    {/* Shadow */}
    <ellipse cx="155" cy="236" rx="62" ry="11" fill="#7B2CBF" fillOpacity="0.16" />

    {/* Robot Antennae */}
    <line x1="130" y1="74" x2="122" y2="54" stroke="#7B2CBF" strokeWidth="4" strokeLinecap="round" />
    <circle cx="121" cy="51" r="6" fill="url(#pgPink)" />
    <line x1="180" y1="74" x2="188" y2="54" stroke="#7B2CBF" strokeWidth="4" strokeLinecap="round" />
    <circle cx="189" cy="51" r="6" fill="url(#pgPink)" />

    {/* Robot Legs */}
    <rect x="128" y="204" width="20" height="24" rx="10" fill="#6B21A8" />
    <rect x="162" y="204" width="20" height="24" rx="10" fill="#6B21A8" />
    <ellipse cx="138" cy="227" rx="13" ry="6" fill="#FBCFE8" />
    <ellipse cx="172" cy="227" rx="13" ry="6" fill="#FBCFE8" />

    {/* Robot Torso */}
    <rect x="116" y="142" width="78" height="68" rx="30" fill="url(#pgRobotBody)" />
    <path d="M122 178C122 162 188 162 188 178C188 198 173 208 155 208C137 208 122 198 122 178Z" fill="#FBCFE8" />
    <circle cx="155" cy="158" r="7" fill="#7DD3FC" />

    {/* Robot Arms */}
    <path d="M118 156L90 132" stroke="#7B2CBF" strokeWidth="14" strokeLinecap="round" />
    <circle cx="88" cy="130" r="10" fill="#FBCFE8" />
    <path d="M192 156L215 175" stroke="#7B2CBF" strokeWidth="14" strokeLinecap="round" />
    <circle cx="216" cy="177" r="10" fill="#FBCFE8" />

    {/* Robot Head */}
    <rect x="103" y="70" width="104" height="78" rx="32" fill="url(#pgRobotBody)" />
    <rect x="94" y="96" width="12" height="26" rx="6" fill="url(#pgPink)" />
    <rect x="204" y="96" width="12" height="26" rx="6" fill="url(#pgPink)" />
    {/* Visor */}
    <rect x="116" y="84" width="78" height="50" rx="20" fill="#1F0B36" />
    {/* Focused Analyzing Eyes */}
    <circle cx="138" cy="107" r="7" fill="#7DD3FC" />
    <circle cx="172" cy="107" r="7" fill="#7DD3FC" />
    <circle cx="140" cy="105" r="2.2" fill="#FFFFFF" />
    <circle cx="174" cy="105" r="2.2" fill="#FFFFFF" />
    <path d="M146 121C151 125 159 125 164 121" stroke="#7DD3FC" strokeWidth="3.2" strokeLinecap="round" />
  </svg>
);

export const RobotWavingSVG: React.FC<{ className?: string }> = ({ className = 'w-44 h-44' }) => (
  <svg viewBox="0 0 220 220" fill="none" className={className} role="img" aria-label="Waving AI mascot robot">
    <defs>
      <linearGradient id="waveBody" x1="55" y1="45" x2="165" y2="195" gradientUnits="userSpaceOnUse">
        <stop stopColor="#9333EA" />
        <stop offset="1" stopColor="#7B2CBF" />
      </linearGradient>
      <linearGradient id="wavePink" x1="0" y1="0" x2="1" y2="1">
        <stop stopColor="#FBCFE8" />
        <stop offset="1" stopColor="#EC4899" />
      </linearGradient>
    </defs>
    <ellipse cx="110" cy="198" rx="48" ry="9" fill="#7B2CBF" fillOpacity="0.14" />
    {/* Stars */}
    <path d="M38 56L41 48L44 56L52 59L44 62L41 70L38 62L30 59L38 56Z" fill="#EC4899" />
    <path d="M180 42L182.5 36L185 42L191 44.5L185 47L182.5 53L180 47L174 44.5L180 42Z" fill="#9333EA" />
    {/* Antenna */}
    <line x1="110" y1="52" x2="110" y2="32" stroke="#7B2CBF" strokeWidth="4" strokeLinecap="round" />
    <circle cx="110" cy="28" r="6" fill="url(#wavePink)" />
    {/* Legs */}
    <rect x="86" y="168" width="18" height="22" rx="9" fill="#6B21A8" />
    <rect x="116" y="168" width="18" height="22" rx="9" fill="#6B21A8" />
    <ellipse cx="95" cy="190" rx="11" ry="5.5" fill="#FBCFE8" />
    <ellipse cx="125" cy="190" rx="11" ry="5.5" fill="#FBCFE8" />
    {/* Waving Right Arm */}
    <path d="M148 126L178 86" stroke="#7B2CBF" strokeWidth="13" strokeLinecap="round" />
    <circle cx="180" cy="82" r="10" fill="#FBCFE8" />
    {/* Left Arm */}
    <path d="M72 128L52 150" stroke="#7B2CBF" strokeWidth="13" strokeLinecap="round" />
    <circle cx="50" cy="152" r="9.5" fill="#FBCFE8" />
    {/* Body */}
    <rect x="74" y="114" width="72" height="60" rx="26" fill="url(#waveBody)" />
    <path d="M80 144C80 130 140 130 140 144C140 162 126 172 110 172C94 172 80 162 80 144Z" fill="#FBCFE8" />
    <rect x="97" y="124" width="26" height="6" rx="3" fill="#7DD3FC" />
    {/* Head */}
    <rect x="62" y="48" width="96" height="72" rx="30" fill="url(#waveBody)" />
    <rect x="54" y="72" width="10" height="24" rx="5" fill="url(#wavePink)" />
    <rect x="156" y="72" width="10" height="24" rx="5" fill="url(#wavePink)" />
    <rect x="74" y="61" width="72" height="46" rx="18" fill="#1F0B36" />
    {/* Happy Arched Eyes */}
    <path d="M88 83C91 77 99 77 102 83" stroke="#7DD3FC" strokeWidth="4" strokeLinecap="round" />
    <path d="M118 83C121 77 129 77 132 83" stroke="#7DD3FC" strokeWidth="4" strokeLinecap="round" />
    <path d="M101 94C106 99 114 99 119 94" stroke="#7DD3FC" strokeWidth="3.2" strokeLinecap="round" />
  </svg>
);

export const RobotContactSVG: React.FC<{ className?: string }> = ({ className = 'w-60 h-60' }) => (
  <svg viewBox="0 0 260 250" fill="none" className={className} role="img" aria-label="AI mascot robot holding an envelope and smartphone">
    <defs>
      <linearGradient id="cBody" x1="70" y1="45" x2="190" y2="215" gradientUnits="userSpaceOnUse">
        <stop stopColor="#9333EA" />
        <stop offset="1" stopColor="#7B2CBF" />
      </linearGradient>
      <linearGradient id="cPink" x1="0" y1="0" x2="1" y2="1">
        <stop stopColor="#FBCFE8" />
        <stop offset="1" stopColor="#EC4899" />
      </linearGradient>
    </defs>
    <ellipse cx="130" cy="226" rx="64" ry="11" fill="#7B2CBF" fillOpacity="0.16" />
    {/* Antenna */}
    <line x1="130" y1="54" x2="130" y2="31" stroke="#7B2CBF" strokeWidth="4" strokeLinecap="round" />
    <circle cx="130" cy="26" r="6.5" fill="url(#cPink)" />
    {/* Legs */}
    <rect x="103" y="190" width="20" height="26" rx="10" fill="#6B21A8" />
    <rect x="137" y="190" width="20" height="26" rx="10" fill="#6B21A8" />
    <ellipse cx="113" cy="216" rx="12" ry="6" fill="#FBCFE8" />
    <ellipse cx="147" cy="216" rx="12" ry="6" fill="#FBCFE8" />
    {/* Body */}
    <rect x="90" y="126" width="80" height="68" rx="28" fill="url(#cBody)" />
    <path d="M96 158C96 144 164 144 164 158C164 178 148 190 130 190C112 190 96 178 96 158Z" fill="#FBCFE8" />
    {/* Left Arm holding Envelope */}
    <path d="M90 144L56 154" stroke="#7B2CBF" strokeWidth="14" strokeLinecap="round" />
    <g transform="translate(20, 128) rotate(-8)">
      <rect x="0" y="0" width="52" height="36" rx="8" fill="#FFFFFF" stroke="#EC4899" strokeWidth="2.5" />
      <path d="M3 5L26 22L49 5" stroke="#EC4899" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
    </g>
    <circle cx="58" cy="155" r="9.5" fill="#FBCFE8" />
    {/* Right Arm holding Smartphone */}
    <path d="M170 144L202 134" stroke="#7B2CBF" strokeWidth="14" strokeLinecap="round" />
    <g transform="translate(196, 102) rotate(10)">
      <rect x="0" y="0" width="32" height="52" rx="8" fill="#32104F" stroke="#FBCFE8" strokeWidth="2.5" />
      <rect x="5" y="7" width="22" height="34" rx="4" fill="#E9D5FF" />
      <circle cx="16" cy="46" r="2.2" fill="#EC4899" />
    </g>
    <circle cx="200" cy="135" r="9.5" fill="#FBCFE8" />
    {/* Head */}
    <rect x="78" y="50" width="104" height="78" rx="32" fill="url(#cBody)" />
    <rect x="69" y="76" width="11" height="26" rx="5.5" fill="url(#cPink)" />
    <rect x="180" y="76" width="11" height="26" rx="5.5" fill="url(#cPink)" />
    <rect x="91" y="64" width="78" height="50" rx="20" fill="#1F0B36" />
    <path d="M107 88C110 82 118 82 121 88" stroke="#7DD3FC" strokeWidth="4" strokeLinecap="round" />
    <path d="M139 88C142 82 150 82 153 88" stroke="#7DD3FC" strokeWidth="4" strokeLinecap="round" />
    <path d="M121 100C126 105 134 105 139 100" stroke="#7DD3FC" strokeWidth="3.2" strokeLinecap="round" />
  </svg>
);

export const CartoonCalendarSVG: React.FC<{ day: string; accent: 'pink' | 'purple' }> = ({
  day,
  accent,
}) => {
  const topGrad = accent === 'pink' ? '#EC4899' : '#7B2CBF';
  const badgeBg = accent === 'pink' ? '#FDF2F8' : '#FAF5FF';
  return (
    <svg viewBox="0 0 88 88" fill="none" className="w-16 h-16 shrink-0" aria-hidden="true">
      <rect x="10" y="16" width="68" height="62" rx="16" fill="#FFFFFF" stroke="#E9D5FF" strokeWidth="2.5" />
      <path d="M10 32C10 23.1634 17.1634 16 26 16H62C70.8366 16 78 23.1634 78 32V36H10V32Z" fill={topGrad} />
      <rect x="24" y="8" width="8" height="16" rx="4" fill="#32104F" />
      <rect x="56" y="8" width="8" height="16" rx="4" fill="#32104F" />
      <rect x="18" y="42" width="52" height="28" rx="8" fill={badgeBg} />
      <text
        x="44"
        y="62"
        textAnchor="middle"
        fill="#32104F"
        fontSize="19"
        fontWeight="800"
        fontFamily="Poppins, sans-serif"
      >
        {day}
      </text>
    </svg>
  );
};

export const TopicCartoonSVG: React.FC<{ iconKey: TopicItem['iconKey']; variant: 'ug' | 'pg' }> = ({
  iconKey,
  variant,
}) => {
  const bg = variant === 'ug' ? '#FDF2F8' : '#F3E8FF';
  const primary = variant === 'ug' ? '#EC4899' : '#7B2CBF';
  const secondary = variant === 'ug' ? '#9333EA' : '#C026D3';

  return (
    <div
      className="w-14 h-14 rounded-2xl flex items-center justify-center shrink-0 border border-purple-200/70"
      style={{ backgroundColor: bg }}
    >
      <svg viewBox="0 0 48 48" fill="none" className="w-9 h-9" aria-hidden="true">
        {iconKey === 'everyday-ai' && (
          <>
            <rect x="10" y="10" width="28" height="22" rx="7" fill={primary} />
            <circle cx="19" cy="21" r="3" fill="#FFFFFF" />
            <circle cx="29" cy="21" r="3" fill="#FFFFFF" />
            <path d="M18 38H30" stroke={secondary} strokeWidth="3.5" strokeLinecap="round" />
            <circle cx="24" cy="6" r="2.5" fill={secondary} />
          </>
        )}
        {iconKey === 'ml-problem' && (
          <>
            <circle cx="15" cy="15" r="5" fill={primary} />
            <circle cx="33" cy="15" r="5" fill={secondary} />
            <circle cx="24" cy="33" r="6" fill={primary} />
            <path d="M19 18L22 28M29 18L26 28M20 15H28" stroke={secondary} strokeWidth="2.8" strokeLinecap="round" />
          </>
        )}
        {iconKey === 'smart-agri' && (
          <>
            <path d="M24 38V20" stroke={secondary} strokeWidth="3.2" strokeLinecap="round" />
            <path d="M24 24C16 24 12 18 14 12C20 12 24 16 24 24Z" fill={primary} />
            <path d="M24 20C32 20 36 14 34 8C28 8 24 12 24 20Z" fill={secondary} />
            <circle cx="35" cy="34" r="5" fill={primary} opacity="0.85" />
          </>
        )}
        {iconKey === 'iot-auto' && (
          <>
            <rect x="15" y="15" width="18" height="18" rx="5" fill={primary} />
            <circle cx="24" cy="24" r="4" fill="#FFFFFF" />
            <path d="M24 7V12M24 36V41M7 24H12M36 24H41" stroke={secondary} strokeWidth="3" strokeLinecap="round" />
          </>
        )}
        {iconKey === 'ai-health' && (
          <>
            <path
              d="M24 38C24 38 10 29 10 19C10 14 14 10 19 10C22 10 24 12 24 14C24 12 26 10 29 10C34 10 38 14 38 19C38 29 24 38 24 38Z"
              fill={primary}
            />
            <path d="M16 22H20L22 18L26 26L28 22H32" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          </>
        )}
        {iconKey === 'agentic-ai' && (
          <>
            <circle cx="24" cy="24" r="14" stroke={primary} strokeWidth="3" strokeDasharray="5 3" />
            <rect x="17" y="17" width="14" height="14" rx="5" fill={secondary} />
            <circle cx="24" cy="24" r="3" fill="#FFFFFF" />
          </>
        )}
        {iconKey === 'xai' && (
          <>
            <circle cx="22" cy="22" r="11" stroke={primary} strokeWidth="3.2" fill="#FFFFFF" />
            <circle cx="22" cy="22" r="4.5" fill={secondary} />
            <path d="M30 30L39 39" stroke={primary} strokeWidth="4" strokeLinecap="round" />
          </>
        )}
        {iconKey === 'federated' && (
          <>
            <circle cx="24" cy="11" r="4.5" fill={primary} />
            <circle cx="12" cy="33" r="4.5" fill={secondary} />
            <circle cx="36" cy="33" r="4.5" fill={secondary} />
            <path d="M24 15.5L14 29M24 15.5L34 29M16.5 33H31.5" stroke={primary} strokeWidth="2.5" strokeLinecap="round" />
          </>
        )}
        {iconKey === 'multimodal' && (
          <>
            <rect x="9" y="11" width="18" height="18" rx="5" fill={primary} />
            <rect x="21" y="19" width="18" height="18" rx="5" fill={secondary} fillOpacity="0.9" />
            <circle cx="30" cy="28" r="3.5" fill="#FFFFFF" />
          </>
        )}
        {iconKey === 'rag' && (
          <>
            <rect x="10" y="10" width="16" height="24" rx="4" fill={primary} />
            <rect x="22" y="14" width="16" height="24" rx="4" fill={secondary} />
            <path d="M26 22H34M26 27H32" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" />
          </>
        )}
      </svg>
    </div>
  );
};

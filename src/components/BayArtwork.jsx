import { BAY_THEMES } from '../data/mockData';
import { Zap } from 'lucide-react';

export default function BayArtwork({
  themeId = 'emerald',
  bayCode = 'P-01',
  hasEV = false,
  className = 'h-40',
  children,
}) {
  const theme = BAY_THEMES.find((t) => t.id === themeId) || BAY_THEMES[0];

  return (
    <div
      className={`relative overflow-hidden bg-gradient-to-br ${theme.gradient} ${className}`}
    >
      {/* Architectural parking bay lines */}
      <svg
        className="pointer-events-none absolute inset-0 h-full w-full opacity-25"
        viewBox="0 0 360 180"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
      >
        <defs>
          <pattern id={`grid-${themeId}`} width="28" height="28" patternUnits="userSpaceOnUse">
            <path d="M 28 0 L 0 0 0 28" fill="none" stroke="white" strokeWidth="0.6" strokeOpacity="0.45" />
          </pattern>
        </defs>
        <rect width="360" height="180" fill={`url(#grid-${themeId})`} />
        {/* Perspective bay stripes */}
        <path d="M55 180 L110 72 L250 72 L305 180" stroke={theme.accent} strokeWidth="3" strokeDasharray="8 6" />
        <path d="M125 180 L150 96 L210 96 L235 180" stroke="white" strokeWidth="1.5" strokeOpacity="0.55" />
        {/* Stylized roof / canopy arc */}
        <path d="M24 58 Q180 12 336 58" stroke="white" strokeWidth="2" strokeOpacity="0.5" />
        {/* Minimal car silhouette top-down */}
        <rect x="148" y="98" width="64" height="58" rx="14" stroke="white" strokeWidth="2" fill="white" fillOpacity="0.12" />
        <rect x="158" y="109" width="44" height="16" rx="5" fill="white" fillOpacity="0.22" />
        <rect x="158" y="131" width="44" height="12" rx="4" fill="white" fillOpacity="0.16" />
        {/* Bay P marker */}
        <text
          x="30"
          y="156"
          fill="white"
          fillOpacity="0.22"
          fontSize="44"
          fontWeight="800"
          fontFamily="Plus Jakarta Sans, sans-serif"
        >
          {bayCode}
        </text>
      </svg>

      {/* Soft light orb */}
      <div className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-white/15 blur-2xl" />

      {hasEV && (
        <div className="pointer-events-none absolute bottom-3 right-3 flex items-center gap-1 rounded-full bg-black/30 px-2 py-0.5 text-[10px] font-semibold text-emerald-200 backdrop-blur-sm">
          <Zap className="h-3 w-3 fill-emerald-300 text-emerald-300" />
          EV Fast Ready
        </div>
      )}

      {children}
    </div>
  );
}

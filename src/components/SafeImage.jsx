import React, { useMemo, useState } from "react";

const svgPlaceholder = encodeURIComponent(`
<svg xmlns="http://www.w3.org/2000/svg" width="800" height="600">
  <defs>
    <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#f1f5f9"/>
      <stop offset="1" stop-color="#e2e8f0"/>
    </linearGradient>
  </defs>
  <rect width="100%" height="100%" fill="url(#g)"/>
  <g fill="none" stroke="#94a3b8" stroke-width="16" stroke-linecap="round" stroke-linejoin="round">
    <rect x="120" y="120" width="560" height="360" rx="28" />
    <path d="M220 400l120-120 120 120 90-90 110 110"/>
    <circle cx="300" cy="250" r="34"/>
  </g>
  <text x="50%" y="86%" text-anchor="middle" font-family="Inter, system-ui, sans-serif" font-size="28" fill="#64748b">
    Photo coming soon
  </text>
</svg>
`);

export const DEFAULT_PLACEHOLDER =
  "data:image/svg+xml;charset=utf-8," + svgPlaceholder;

const normalizeSrc = (src) => {
  if (src == null) return "";
  const s = String(src).trim();
  return s;
};

const SafeImage = ({
  src,
  alt,
  className,
  fallbackSrc = DEFAULT_PLACEHOLDER,
  ...props
}) => {
  const [failed, setFailed] = useState(false);
  const normalized = useMemo(() => normalizeSrc(src), [src]);
  const finalSrc = !failed && normalized ? normalized : fallbackSrc;

  return (
    <img
      src={finalSrc}
      alt={alt}
      className={className}
      onError={() => setFailed(true)}
      loading="lazy"
      {...props}
    />
  );
};

export default SafeImage;


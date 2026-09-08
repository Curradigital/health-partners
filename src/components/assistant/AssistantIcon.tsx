import { useId } from 'react';

/** Translucent flower from the supplied icon 10 reference. */
export function AssistantIcon({ className }: { className?: string }) {
  const id = useId();
  const colors = ['#dd81ff', '#8d47fa', '#b45df5', '#9270ff', '#497aff', '#578cff', '#aea0ff'];
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden="true" fill="none">
      <defs>
        {colors.map((color, index) => <linearGradient key={color} id={`${id}-${index}`} x1="50" y1="4" x2="50" y2="62" gradientUnits="userSpaceOnUse">
          <stop stopColor={color} stopOpacity=".65" />
          <stop offset="1" stopColor={index > 3 ? '#314aff' : '#7525eb'} stopOpacity=".83" />
        </linearGradient>)}
      </defs>
      {colors.map((color, index) => <path key={color} d="M50 5C34 5 26 31 38 45C42 50 47 53 50 58C53 53 58 50 62 45C74 31 66 5 50 5Z" fill={`url(#${id}-${index})`} transform={`rotate(${index * 360 / 7} 50 50)`} />)}
      <path d="m50 41 3 5 6-2-2 6 5 3-6 2 1 6-6-3-4 5-1-6-6-1 5-4-3-5 6 1Z" fill="white" />
    </svg>
  );
}

import React from 'react';

interface BorderBeamProps {
  size?: number;
  duration?: number;
  delay?: number;
  borderWidth?: number;
  colorFrom?: string;
  colorTo?: string;
}

export const BorderBeam: React.FC<BorderBeamProps> = ({
  size = 200,
  duration = 15,
  delay = 0,
  borderWidth = 1.5,
  colorFrom = '#ffffff',
  colorTo = '#a1a1aa',
}) => {
  return (
    <div
      style={{
        ['--size' as string]: `${size}px`,
        ['--duration' as string]: `${duration}s`,
        ['--delay' as string]: `${delay}s`,
        ['--border-width' as string]: `${borderWidth}px`,
        ['--color-from' as string]: colorFrom,
        ['--color-to' as string]: colorTo,
      } as React.CSSProperties}
      className="pointer-events-none absolute inset-0 rounded-[inherit] [border:calc(var(--border-width)*1px)_solid_transparent]"
    >
      <div
        className="absolute aspect-square w-[calc(var(--size)*1px)] animate-border-beam [animation-delay:var(--delay)] [background:linear-gradient(to_right,var(--color-from),var(--color-to))] [offset-anchor:calc(var(--size)*-0.5px)_50%] [offset-path:rect(0_auto_auto_0_round_calc(var(--size)*1px))]"
        style={{
          animationDelay: `var(--delay)`,
        }}
      />
      <style jsx>{`
        @keyframes border-beam {
          to {
            offset-distance: 100%;
          }
        }
        .animate-border-beam {
          animation: border-beam var(--duration) infinite linear;
        }
      `}</style>
    </div>
  );
};

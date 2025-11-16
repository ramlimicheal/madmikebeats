import React, { ReactNode } from 'react';
import { cn } from '../../lib/utils';

interface BentoGridProps {
  children: ReactNode;
  className?: string;
}

export const BentoGrid: React.FC<BentoGridProps> = ({ children, className }) => {
  return (
    <div
      className={cn(
        "grid w-full auto-rows-[20rem] grid-cols-3 gap-5",
        className
      )}
    >
      {children}
    </div>
  );
};

interface BentoCardProps {
  name: string;
  className: string;
  background: ReactNode;
  Icon: React.ComponentType<{ className?: string }>;
  description: string;
  href?: string;
  cta?: string;
}

export const BentoCard: React.FC<BentoCardProps> = ({
  name,
  className,
  background,
  Icon,
  description,
  href,
  cta,
}) => {
  return (
    <div
      className={cn(
        "group relative col-span-3 flex flex-col justify-between overflow-hidden rounded-2xl",
        "bg-black border border-zinc-800/50",
        "hover:border-amber-500/30 transition-all duration-500",
        "shadow-xl hover:shadow-2xl hover:shadow-amber-500/10",
        className
      )}
    >
      {/* Background Layer */}
      <div className="absolute inset-0 bg-gradient-to-br from-zinc-900 via-black to-zinc-900" />
      
      {/* Animated Border Gradient */}
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
        <div className="absolute inset-0 bg-gradient-to-r from-amber-500/10 via-orange-500/10 to-amber-500/10 blur-xl" />
      </div>

      {/* Content */}
      <div className="relative z-10 flex flex-col justify-between h-full p-6">
        <div className="flex flex-col gap-3">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-amber-500/20 to-orange-500/20 border border-amber-500/30 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
            <Icon className="h-6 w-6 text-amber-500" />
          </div>
          
          <div className="space-y-1.5">
            <h3 className="text-lg font-bold text-white leading-tight group-hover:text-amber-500 transition-colors duration-300">
              {name}
            </h3>
            <p className="text-zinc-400 text-sm leading-relaxed">{description}</p>
          </div>
        </div>

        {href && cta && (
          <div className="mt-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <a
              href={href}
              className="inline-flex items-center gap-2 text-xs font-medium text-amber-500 hover:text-amber-400 transition-colors"
            >
              {cta}
              <span className="group-hover:translate-x-1 transition-transform duration-300">→</span>
            </a>
          </div>
        )}
      </div>

      {/* Background Animations */}
      {background}
    </div>
  );
};

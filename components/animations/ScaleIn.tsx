import React from 'react';
import { useScrollAnimation } from '../../hooks/useScrollAnimation';

interface ScaleInProps {
  children: React.ReactNode;
  delay?: number;
  duration?: number;
  threshold?: number;
  scale?: number;
  className?: string;
}

export const ScaleIn: React.FC<ScaleInProps> = ({
  children,
  delay = 0,
  duration = 600,
  threshold = 0.2,
  scale = 0.8,
  className = '',
}) => {
  const { elementRef, isVisible } = useScrollAnimation({ threshold, triggerOnce: true });

  return (
    <div
      ref={elementRef}
      className={className}
      style={{
        opacity: isVisible ? 1 : 0,
        transform: isVisible ? 'scale(1)' : `scale(${scale})`,
        transition: `opacity ${duration}ms ease-out ${delay}ms, transform ${duration}ms ease-out ${delay}ms`,
      }}
    >
      {children}
    </div>
  );
};

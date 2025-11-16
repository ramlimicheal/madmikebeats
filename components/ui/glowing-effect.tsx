"use client";
import React, { useRef, useEffect } from "react";

interface GlowingEffectProps {
    spread?: number;
    glow?: boolean;
    disabled?: boolean;
    proximity?: number;
    inactiveZone?: number;
}

export const GlowingEffect: React.FC<GlowingEffectProps> = ({
    spread = 40,
    glow = true,
    disabled = false,
    proximity = 64,
    inactiveZone = 0.01,
}) => {
    const ref = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const parent = ref.current?.parentElement;
        if (!parent || disabled || !glow) return;

        const handleMouseMove = (e: MouseEvent) => {
            const rect = parent.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            const size = Math.min(rect.width, rect.height);
            const proximityValue = proximity * (size / 256);
            
            const opacity = (
                1 - Math.max(0, Math.min(1, Math.hypot(x - rect.width/2, y - rect.height/2) / (size * inactiveZone) - 1))
            );

            parent.style.setProperty("--glow-x", `${x}px`);
            parent.style.setProperty("--glow-y", `${y}px`);
            parent.style.setProperty("--glow-spread", `${spread}px`);
            parent.style.setProperty("--glow-proximity", `${proximityValue}px`);
            parent.style.setProperty("--glow-opacity", `${opacity}`);
        };
        
        const handleMouseLeave = () => {
             parent.style.setProperty("--glow-opacity", '0');
        };

        parent.addEventListener("mousemove", handleMouseMove);
        parent.addEventListener("mouseleave", handleMouseLeave);

        return () => {
            parent.removeEventListener("mousemove", handleMouseMove);
            parent.removeEventListener("mouseleave", handleMouseLeave);
        };
    }, [disabled, glow, spread, proximity, inactiveZone]);

    if (disabled || !glow) return null;

    return (
        <div ref={ref} className="pointer-events-none absolute inset-0 -z-10">
            <div
                className="absolute h-full w-full opacity-[var(--glow-opacity,0)] transition-opacity duration-300"
                style={{
                    background:
                        "radial-gradient(circle at var(--glow-x) var(--glow-y), rgba(128,128,128,0.15) 0px, transparent var(--glow-spread), transparent var(--glow-proximity))",
                }}
            />
        </div>
    );
};

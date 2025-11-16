import React, { useEffect, useRef } from "react";

const BackgroundRippleEffect = () => {
    const gridRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const handleMouseMove = (e: MouseEvent) => {
            if (!gridRef.current) return;
            const cells = gridRef.current.children;
            for (let i = 0; i < cells.length; i++) {
                const cell = cells[i] as HTMLDivElement;
                const rect = cell.getBoundingClientRect();
                const dx = e.clientX - (rect.left + rect.width / 2);
                const dy = e.clientY - (rect.top + rect.height / 2);
                const distance = Math.sqrt(dx * dx + dy * dy);
                
                // Opacity falls off with distance from the cursor
                const opacity = Math.max(0, 1 - distance / 350);
                cell.style.opacity = `${opacity}`;
            }
        };

        window.addEventListener("mousemove", handleMouseMove);
        return () => {
            window.removeEventListener("mousemove", handleMouseMove);
        };
    }, []);

    const numColumns = 25;
    const numRows = 15;
    const totalCells = numColumns * numRows;

    return (
        <div
            ref={gridRef}
            className="absolute inset-0 grid h-full w-full -z-10"
            style={{
                gridTemplateColumns: `repeat(${numColumns}, 1fr)`,
                gridTemplateRows: `repeat(${numRows}, 1fr)`,
            }}
        >
            {[...Array(totalCells)].map((_, i) => (
                <div
                    key={i}
                    className="border-x border-t border-zinc-800/80 bg-zinc-900 transition-opacity duration-500"
                    style={{ opacity: 0 }}
                />
            ))}
        </div>
    );
};

export default BackgroundRippleEffect;

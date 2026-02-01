"use client";

import { useState, useRef, useEffect } from "react";
import { Info } from "lucide-react";

interface TooltipProps {
    content: string;
}

export function Tooltip({ content }: TooltipProps) {
    const [isVisible, setIsVisible] = useState(false);
    const tooltipRef = useRef<HTMLDivElement>(null);
    const buttonRef = useRef<HTMLButtonElement>(null);

    useEffect(() => {
        function handleClickOutside(event: MouseEvent) {
            if (
                tooltipRef.current &&
                !tooltipRef.current.contains(event.target as Node) &&
                buttonRef.current &&
                !buttonRef.current.contains(event.target as Node)
            ) {
                setIsVisible(false);
            }
        }

        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    return (
        <div className="relative inline-flex items-center ml-1">
            <button
                ref={buttonRef}
                type="button"
                className="text-muted hover:text-accent-amber transition-colors p-0.5 rounded-full hover:bg-input-bg"
                onMouseEnter={() => setIsVisible(true)}
                onMouseLeave={() => setIsVisible(false)}
                onClick={() => setIsVisible(!isVisible)}
                aria-label="More information"
            >
                <Info size={14} />
            </button>
            {isVisible && (
                <div
                    ref={tooltipRef}
                    className="absolute z-50 bottom-full left-1/2 -translate-x-1/2 mb-2 px-3 py-2 text-sm bg-card-bg border border-card-border rounded-lg shadow-xl max-w-xs whitespace-normal"
                    style={{ minWidth: "200px" }}
                >
                    <div className="text-foreground">{content}</div>
                    <div className="absolute top-full left-1/2 -translate-x-1/2 -mt-px">
                        <div className="border-8 border-transparent border-t-card-border"></div>
                    </div>
                </div>
            )}
        </div>
    );
}

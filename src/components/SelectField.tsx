"use client";

import { Tooltip } from "./Tooltip";
import { tooltips } from "@/lib/promptData";

interface SelectFieldProps {
    label: string;
    value: string;
    options: string[];
    onChange: (value: string) => void;
    showTooltip?: boolean;
}

export function SelectField({
    label,
    value,
    options,
    onChange,
    showTooltip = false,
}: SelectFieldProps) {
    // Check if current value has a tooltip
    const tooltipContent = tooltips[value];

    return (
        <div className="flex flex-col gap-1.5">
            <label className="text-sm font-medium text-muted flex items-center">
                {label}
                {showTooltip && tooltipContent && <Tooltip content={tooltipContent} />}
            </label>
            <select
                value={value}
                onChange={(e) => onChange(e.target.value)}
                className="w-full px-3 py-2.5 bg-input-bg border border-card-border rounded-lg text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-accent-amber focus:border-transparent transition-all cursor-pointer appearance-none"
                style={{
                    backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='%23737373' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpolyline points='6 9 12 15 18 9'%3E%3C/polyline%3E%3C/svg%3E")`,
                    backgroundRepeat: "no-repeat",
                    backgroundPosition: "right 12px center",
                    paddingRight: "36px",
                }}
            >
                {options.map((option) => (
                    <option key={option} value={option} className="bg-input-bg">
                        {option}
                    </option>
                ))}
            </select>
        </div>
    );
}

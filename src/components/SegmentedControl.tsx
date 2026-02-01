"use client";

interface SegmentedControlProps {
    label: string;
    value: string;
    options: string[];
    onChange: (value: string) => void;
}

export function SegmentedControl({
    label,
    value,
    options,
    onChange,
}: SegmentedControlProps) {
    return (
        <div className="flex flex-col gap-1.5">
            <label className="text-sm font-medium text-muted">{label}</label>
            <div className="flex bg-input-bg rounded-lg p-1 border border-card-border">
                {options.map((option) => (
                    <button
                        key={option}
                        type="button"
                        onClick={() => onChange(option)}
                        className={`flex-1 px-3 py-2 text-sm font-medium rounded-md transition-all ${value === option
                                ? "bg-accent-amber text-background shadow-sm"
                                : "text-muted hover:text-foreground"
                            }`}
                    >
                        {option}
                    </button>
                ))}
            </div>
        </div>
    );
}

"use client";

interface TextFieldProps {
    label: string;
    value: string;
    onChange: (value: string) => void;
    placeholder?: string;
}

export function TextField({
    label,
    value,
    onChange,
    placeholder,
}: TextFieldProps) {
    return (
        <div className="flex flex-col gap-1.5">
            <label className="text-sm font-medium text-muted">{label}</label>
            <input
                type="text"
                value={value}
                onChange={(e) => onChange(e.target.value)}
                placeholder={placeholder}
                className="w-full px-3 py-2.5 bg-input-bg border border-card-border rounded-lg text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-accent-amber focus:border-transparent transition-all placeholder:text-muted"
            />
        </div>
    );
}

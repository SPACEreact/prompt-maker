"use client";

import { ReactNode } from "react";

interface FormSectionProps {
    title: string;
    icon?: ReactNode;
    children: ReactNode;
}

export function FormSection({ title, icon, children }: FormSectionProps) {
    return (
        <div className="bg-card-bg border border-card-border rounded-xl p-5 shadow-lg">
            <div className="flex items-center gap-2 mb-4 pb-3 border-b border-card-border">
                {icon && <span className="text-accent-amber">{icon}</span>}
                <h2 className="text-lg font-semibold text-foreground">{title}</h2>
            </div>
            <div className="space-y-4">{children}</div>
        </div>
    );
}

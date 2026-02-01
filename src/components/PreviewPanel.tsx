"use client";

import { useState } from "react";
import { Copy, Check, FileText, Sparkles } from "lucide-react";

interface PreviewPanelProps {
    visualsText: string;
    motionText: string;
    enhancedPrompt?: string | null;
}

export function PreviewPanel({ visualsText, motionText, enhancedPrompt }: PreviewPanelProps) {
    const [copied, setCopied] = useState(false);
    const [showEnhanced, setShowEnhanced] = useState(true);

    const fullText = enhancedPrompt && showEnhanced
        ? enhancedPrompt
        : `${visualsText}\n\n${motionText}`;

    const handleCopy = async () => {
        try {
            await navigator.clipboard.writeText(fullText);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        } catch (err) {
            console.error("Failed to copy text:", err);
        }
    };

    return (
        <div className="bg-card-bg border border-card-border rounded-xl shadow-lg flex flex-col h-full">
            {/* Header */}
            <div className="flex items-center justify-between p-4 border-b border-card-border">
                <div className="flex items-center gap-2">
                    <FileText className="text-accent-amber" size={20} />
                    <h2 className="text-lg font-semibold text-foreground">
                        Generated Prompt
                    </h2>
                </div>
                <button
                    onClick={handleCopy}
                    className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium text-sm transition-all ${copied
                            ? "bg-green-600 text-white copy-success"
                            : "bg-accent-amber text-background hover:bg-amber-500"
                        }`}
                >
                    {copied ? (
                        <>
                            <Check size={16} />
                            Copied!
                        </>
                    ) : (
                        <>
                            <Copy size={16} />
                            Copy All
                        </>
                    )}
                </button>
            </div>

            {/* Enhanced Toggle */}
            {enhancedPrompt && (
                <div className="px-4 pt-3">
                    <button
                        onClick={() => setShowEnhanced(!showEnhanced)}
                        className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${showEnhanced
                                ? "bg-gradient-to-r from-amber-600 to-orange-600 text-white"
                                : "bg-input-bg text-muted hover:text-foreground border border-card-border"
                            }`}
                    >
                        <Sparkles size={12} />
                        {showEnhanced ? "AI Enhanced" : "Show Original"}
                    </button>
                </div>
            )}

            {/* Content */}
            <div className="flex-1 p-4 overflow-auto">
                <div className="font-mono text-sm leading-relaxed space-y-4">
                    {enhancedPrompt && showEnhanced ? (
                        /* Enhanced Prompt */
                        <div>
                            <div className="text-amber-400 text-xs font-semibold uppercase tracking-wider mb-2 flex items-center gap-1">
                                <Sparkles size={12} />
                                AI Enhanced Prompt
                            </div>
                            <p className="text-foreground/90 bg-gradient-to-br from-amber-500/5 to-orange-500/5 p-4 rounded-lg border border-amber-500/20 whitespace-pre-wrap">
                                {enhancedPrompt}
                            </p>
                        </div>
                    ) : (
                        <>
                            {/* Visuals Paragraph */}
                            <div>
                                <div className="text-accent-amber text-xs font-semibold uppercase tracking-wider mb-2">
                                    The Visuals
                                </div>
                                <p className="text-foreground/90 bg-input-bg p-4 rounded-lg border border-card-border">
                                    {visualsText}
                                </p>
                            </div>

                            {/* Motion Paragraph */}
                            <div>
                                <div className="text-accent-blue text-xs font-semibold uppercase tracking-wider mb-2">
                                    The Motion
                                </div>
                                <p className="text-foreground/90 bg-input-bg p-4 rounded-lg border border-card-border">
                                    {motionText}
                                </p>
                            </div>
                        </>
                    )}
                </div>
            </div>

            {/* Footer */}
            <div className="p-4 border-t border-card-border">
                <div className="text-xs text-muted text-center">
                    Use this prompt with Runway, Pika, Sora, or any video generation tool
                </div>
            </div>
        </div>
    );
}

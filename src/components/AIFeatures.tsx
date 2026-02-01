"use client";

import { useState } from "react";
import { Sparkles, Film, Dice6, Loader2, X } from "lucide-react";

interface AIFeaturesProps {
    currentPrompt: string;
    onEnhancedPrompt: (enhanced: string) => void;
    onApplySettings: (settings: Record<string, string>) => void;
}

export function AIFeatures({
    currentPrompt,
    onEnhancedPrompt,
    onApplySettings,
}: AIFeaturesProps) {
    const [isLoading, setIsLoading] = useState(false);
    const [loadingAction, setLoadingAction] = useState<string | null>(null);
    const [filmName, setFilmName] = useState("");
    const [showFilmInput, setShowFilmInput] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const handleEnhance = async () => {
        setIsLoading(true);
        setLoadingAction("enhance");
        setError(null);

        try {
            const response = await fetch("/api/gemini", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ action: "enhance", data: { prompt: currentPrompt } }),
            });

            const result = await response.json();
            if (result.success) {
                onEnhancedPrompt(result.data);
            } else {
                setError(result.error || "Failed to enhance prompt");
            }
        } catch (err) {
            setError("Network error. Please try again.");
            console.error(err);
        } finally {
            setIsLoading(false);
            setLoadingAction(null);
        }
    };

    const handleFilmStyle = async () => {
        if (!filmName.trim()) return;

        setIsLoading(true);
        setLoadingAction("filmStyle");
        setError(null);

        try {
            const response = await fetch("/api/gemini", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ action: "filmStyle", data: { filmName } }),
            });

            const result = await response.json();
            if (result.success) {
                onApplySettings(result.data);
                setShowFilmInput(false);
                setFilmName("");
            } else {
                setError(result.error || "Failed to analyze film style");
            }
        } catch (err) {
            setError("Network error. Please try again.");
            console.error(err);
        } finally {
            setIsLoading(false);
            setLoadingAction(null);
        }
    };

    const handleRandomScene = async () => {
        setIsLoading(true);
        setLoadingAction("random");
        setError(null);

        try {
            const response = await fetch("/api/gemini", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ action: "randomScene", data: {} }),
            });

            const result = await response.json();
            if (result.success) {
                onApplySettings(result.data);
            } else {
                setError(result.error || "Failed to generate scene");
            }
        } catch (err) {
            setError("Network error. Please try again.");
            console.error(err);
        } finally {
            setIsLoading(false);
            setLoadingAction(null);
        }
    };

    return (
        <div className="bg-card-bg border border-card-border rounded-xl p-4 space-y-3">
            <div className="flex items-center gap-2 text-accent-amber">
                <Sparkles size={18} />
                <h3 className="font-semibold text-sm">AI Features</h3>
            </div>

            {error && (
                <div className="bg-red-500/10 border border-red-500/30 rounded-lg p-3 text-red-400 text-sm flex items-center justify-between">
                    <span>{error}</span>
                    <button onClick={() => setError(null)} className="hover:text-red-300">
                        <X size={16} />
                    </button>
                </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                {/* Enhance Prompt */}
                <button
                    onClick={handleEnhance}
                    disabled={isLoading}
                    className="flex items-center justify-center gap-2 px-3 py-2.5 bg-gradient-to-r from-amber-600 to-orange-600 hover:from-amber-500 hover:to-orange-500 text-white rounded-lg text-sm font-medium transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                >
                    {loadingAction === "enhance" ? (
                        <Loader2 size={16} className="animate-spin" />
                    ) : (
                        <Sparkles size={16} />
                    )}
                    Enhance
                </button>

                {/* Film Style Match */}
                <button
                    onClick={() => setShowFilmInput(!showFilmInput)}
                    disabled={isLoading}
                    className="flex items-center justify-center gap-2 px-3 py-2.5 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white rounded-lg text-sm font-medium transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                >
                    <Film size={16} />
                    Film Style
                </button>

                {/* Random Scene */}
                <button
                    onClick={handleRandomScene}
                    disabled={isLoading}
                    className="flex items-center justify-center gap-2 px-3 py-2.5 bg-gradient-to-r from-violet-600 to-purple-600 hover:from-violet-500 hover:to-purple-500 text-white rounded-lg text-sm font-medium transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                >
                    {loadingAction === "random" ? (
                        <Loader2 size={16} className="animate-spin" />
                    ) : (
                        <Dice6 size={16} />
                    )}
                    Random
                </button>
            </div>

            {/* Film Name Input */}
            {showFilmInput && (
                <div className="flex gap-2 animate-in slide-in-from-top-2 duration-200">
                    <input
                        type="text"
                        value={filmName}
                        onChange={(e) => setFilmName(e.target.value)}
                        placeholder="Enter film name (e.g., Blade Runner)"
                        className="flex-1 px-3 py-2 bg-input-bg border border-card-border rounded-lg text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-accent-blue focus:border-transparent"
                        onKeyDown={(e) => e.key === "Enter" && handleFilmStyle()}
                    />
                    <button
                        onClick={handleFilmStyle}
                        disabled={isLoading || !filmName.trim()}
                        className="px-4 py-2 bg-accent-blue hover:bg-blue-500 text-white rounded-lg text-sm font-medium transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
                    >
                        {loadingAction === "filmStyle" ? (
                            <Loader2 size={16} className="animate-spin" />
                        ) : (
                            "Apply"
                        )}
                    </button>
                </div>
            )}

            <p className="text-xs text-muted">
                Powered by Gemini AI • Enhance your prompt, match a film&apos;s style, or generate random scenes
            </p>
        </div>
    );
}

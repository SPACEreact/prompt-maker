"use client";

import { useState } from "react";
import {
  Clapperboard,
  Box,
  Palette,
  Move,
  Video,
  Clock,
} from "lucide-react";

import { FormSection } from "@/components/FormSection";
import { SelectField } from "@/components/SelectField";
import { TextField } from "@/components/TextField";
import { SegmentedControl } from "@/components/SegmentedControl";
import { PreviewPanel } from "@/components/PreviewPanel";
import { AIFeatures } from "@/components/AIFeatures";

import {
  PromptState,
  defaultState,
  generateVisualsParagraph,
  generateMotionParagraph,
  spaceTypes,
  spatialFeelings,
  depthMethods,
  frameLogics,
  lineOrientations,
  primaryShapes,
  tonalRanges,
  coincidences,
  lightFunctions,
  colorTemps,
  visualIntensities,
  saturationLevels,
  dominantHues,
  accentHues,
  movementTypes,
  tempos,
  paths,
  qualities,
  cameraMoves,
  motivations,
  rhythmTypes,
  rhythmPatterns,
  continuities,
} from "@/lib/promptData";

export default function Home() {
  const [state, setState] = useState<PromptState>(defaultState);
  const [enhancedPrompt, setEnhancedPrompt] = useState<string | null>(null);

  const updateState = (key: keyof PromptState, value: string) => {
    setState((prev) => ({ ...prev, [key]: value }));
    setEnhancedPrompt(null); // Clear enhanced prompt when user makes changes
  };

  const applyAISettings = (settings: Record<string, string>) => {
    setState((prev) => ({ ...prev, ...settings }));
    setEnhancedPrompt(null);
  };

  const visualsText = generateVisualsParagraph(state);
  const motionText = generateMotionParagraph(state);
  const fullPrompt = `${visualsText}\n\n${motionText}`;

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-background/80 backdrop-blur-lg border-b border-card-border">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-accent-amber/10 rounded-xl">
              <Clapperboard className="text-accent-amber" size={28} />
            </div>
            <div>
              <h1 className="text-xl font-bold text-foreground">
                Cinematic Storytelling Prompt Builder
              </h1>
              <p className="text-sm text-muted">
                Craft sophisticated prompts for video generation
              </p>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-6">
        <div className="flex flex-col lg:flex-row gap-6">
          {/* Form Sections - Left Side */}
          <div className="flex-1 space-y-6">
            {/* 2-column grid on larger screens */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Section 1: Subject & Space */}
              <FormSection title="Subject & Space" icon={<Box size={20} />}>
                <TextField
                  label="Subject"
                  value={state.subject}
                  onChange={(v) => updateState("subject", v)}
                  placeholder="e.g., A weary detective"
                />
                <SelectField
                  label="Space Type"
                  value={state.spaceType}
                  options={spaceTypes}
                  onChange={(v) => updateState("spaceType", v)}
                  showTooltip
                />
                <SelectField
                  label="Spatial Feeling"
                  value={state.spatialFeeling}
                  options={spatialFeelings}
                  onChange={(v) => updateState("spatialFeeling", v)}
                />
                <SelectField
                  label="Depth Method"
                  value={state.depthMethod}
                  options={depthMethods}
                  onChange={(v) => updateState("depthMethod", v)}
                />
              </FormSection>

              {/* Section 2: Composition & Form */}
              <FormSection
                title="Composition & Form"
                icon={<Box size={20} />}
              >
                <SelectField
                  label="Frame Logic"
                  value={state.frameLogic}
                  options={frameLogics}
                  onChange={(v) => updateState("frameLogic", v)}
                />
                <SelectField
                  label="Line Orientation"
                  value={state.lineOrientation}
                  options={lineOrientations}
                  onChange={(v) => updateState("lineOrientation", v)}
                />
                <SelectField
                  label="Primary Shapes"
                  value={state.primaryShape}
                  options={primaryShapes}
                  onChange={(v) => updateState("primaryShape", v)}
                />
              </FormSection>

              {/* Section 3: Light & Color */}
              <FormSection title="Light & Color" icon={<Palette size={20} />}>
                <SelectField
                  label="Tonal Range"
                  value={state.tonalRange}
                  options={tonalRanges}
                  onChange={(v) => updateState("tonalRange", v)}
                />
                <SelectField
                  label="Coincidence"
                  value={state.coincidence}
                  options={coincidences}
                  onChange={(v) => updateState("coincidence", v)}
                  showTooltip
                />
                <SegmentedControl
                  label="Light Function"
                  value={state.lightFunction}
                  options={lightFunctions}
                  onChange={(v) => updateState("lightFunction", v)}
                />
                <div className="grid grid-cols-2 gap-3">
                  <SelectField
                    label="Dominant Hue"
                    value={state.dominantHue}
                    options={dominantHues}
                    onChange={(v) => updateState("dominantHue", v)}
                  />
                  <SelectField
                    label="Accent Hue"
                    value={state.accentHue}
                    options={accentHues}
                    onChange={(v) => updateState("accentHue", v)}
                  />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <SelectField
                    label="Color Temp"
                    value={state.tempBalance}
                    options={colorTemps}
                    onChange={(v) => updateState("tempBalance", v)}
                  />
                  <SelectField
                    label="Saturation"
                    value={state.saturationLevel}
                    options={saturationLevels}
                    onChange={(v) => updateState("saturationLevel", v)}
                  />
                </div>
                <SelectField
                  label="Visual Intensity"
                  value={state.visualIntensity}
                  options={visualIntensities}
                  onChange={(v) => updateState("visualIntensity", v)}
                />
                <TextField
                  label="Visual Idea"
                  value={state.visualIdea}
                  onChange={(v) => updateState("visualIdea", v)}
                  placeholder="e.g., tension and mystery"
                />
              </FormSection>

              {/* Section 4: Movement Dynamics */}
              <FormSection
                title="Movement Dynamics"
                icon={<Move size={20} />}
              >
                <SelectField
                  label="Movement Type"
                  value={state.movementType}
                  options={movementTypes}
                  onChange={(v) => updateState("movementType", v)}
                  showTooltip
                />
                <SelectField
                  label="Tempo"
                  value={state.tempo}
                  options={tempos}
                  onChange={(v) => updateState("tempo", v)}
                />
                <SelectField
                  label="Path"
                  value={state.path}
                  options={paths}
                  onChange={(v) => updateState("path", v)}
                />
                <SelectField
                  label="Quality"
                  value={state.quality}
                  options={qualities}
                  onChange={(v) => updateState("quality", v)}
                />
              </FormSection>

              {/* Section 5: Camera */}
              <FormSection title="The Camera" icon={<Video size={20} />}>
                <SelectField
                  label="Camera Move"
                  value={state.cameraMove}
                  options={cameraMoves}
                  onChange={(v) => updateState("cameraMove", v)}
                  showTooltip
                />
                <SelectField
                  label="Motivation"
                  value={state.motivation}
                  options={motivations}
                  onChange={(v) => updateState("motivation", v)}
                />
                <TextField
                  label="Start Focus"
                  value={state.startFocus}
                  onChange={(v) => updateState("startFocus", v)}
                  placeholder="e.g., The bloody knife"
                />
                <TextField
                  label="End Focus"
                  value={state.endFocus}
                  onChange={(v) => updateState("endFocus", v)}
                  placeholder="e.g., The killer's face"
                />
              </FormSection>

              {/* Section 6: Rhythm & Time */}
              <FormSection title="Rhythm & Time" icon={<Clock size={20} />}>
                <SelectField
                  label="Rhythm Type"
                  value={state.rhythmType}
                  options={rhythmTypes}
                  onChange={(v) => updateState("rhythmType", v)}
                />
                <SelectField
                  label="Rhythm Pattern"
                  value={state.rhythmPattern}
                  options={rhythmPatterns}
                  onChange={(v) => updateState("rhythmPattern", v)}
                />
                <SelectField
                  label="Continuity"
                  value={state.continuity}
                  options={continuities}
                  onChange={(v) => updateState("continuity", v)}
                  showTooltip
                />
              </FormSection>
            </div>

            {/* AI Features */}
            <AIFeatures
              currentPrompt={fullPrompt}
              onEnhancedPrompt={setEnhancedPrompt}
              onApplySettings={applyAISettings}
            />
          </div>

          {/* Preview Panel - Right Side (Sticky on Desktop) */}
          <div className="lg:w-[420px] lg:shrink-0">
            <div className="lg:sticky lg:top-24 lg:h-[calc(100vh-120px)]">
              <PreviewPanel
                visualsText={visualsText}
                motionText={motionText}
                enhancedPrompt={enhancedPrompt}
              />
            </div>
          </div>
        </div>
      </main>

      {/* Mobile Preview - Fixed at bottom */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 bg-card-bg border-t border-card-border p-4 z-50">
        <div className="max-h-48 overflow-auto">
          <PreviewPanel
            visualsText={visualsText}
            motionText={motionText}
            enhancedPrompt={enhancedPrompt}
          />
        </div>
      </div>

      {/* Add padding at bottom for mobile fixed preview */}
      <div className="lg:hidden h-56"></div>
    </div>
  );
}

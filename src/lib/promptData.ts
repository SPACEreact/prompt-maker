// Prompt builder data and configuration

export const tooltips: Record<string, string> = {
  "Deep": "Layers foreground/background to invite exploration.",
  "Flat": "Compresses depth; feels graphic or trapped.",
  "Ambiguous": "Confuses scale (e.g., fog), creating unease.",
  "Dolly": "Moves the camera through space (intimate/inevitable).",
  "Crane": "High vertical movement (godlike perspective).",
  "Handheld": "Injects instability and nervous energy.",
  "Actual": "Real physical motion grounded in reality.",
  "Relative": "Motion perceived by comparison (fast vs still).",
  "Coincidence of tone": "Subject blends into background (camouflage/fate).",
  "Non-coincidence of tone": "Subject pops out; isolates and emphasizes.",
  "Fragmented": "Splinters action; accelerates thought/stress.",
  "Continuous": "Unbroken flow; makes time feel relentless.",
};

export const spaceTypes = ["Deep", "Flat", "Limited", "Ambiguous"];
export const spatialFeelings = ["Open", "Closed"];
export const depthMethods = ["Perspective", "Overlap", "Size Change", "Aerial Diffusion"];

export const frameLogics = ["Centered", "Asymmetrical", "Rule of Thirds", "Golden Ratio"];
export const lineOrientations = ["Horizontal", "Vertical", "Diagonal", "Curved"];
export const primaryShapes = ["Circle", "Triangle", "Square", "Organic"];

export const tonalRanges = ["High-key", "Low-key", "Full-range"];
export const coincidences = ["Coincidence of tone", "Non-coincidence of tone"];
export const lightFunctions = ["Reveal", "Obscure"];
export const colorTemps = ["Warm", "Cool", "Neutral"];
export const visualIntensities = ["Low", "Medium", "High"];

export const movementTypes = ["Actual", "Relative", "Apparent"];
export const tempos = ["Slow", "Moderate", "Fast"];
export const paths = ["Linear", "Circular", "Erratic"];
export const qualities = ["Smooth", "Abrupt", "Jittery"];

export const cameraMoves = ["Static", "Pan", "Tilt", "Dolly", "Crane", "Handheld"];
export const motivations = ["Follow", "Reveal", "Conceal", "Observe"];

export const rhythmTypes = ["Regular", "Irregular"];
export const rhythmPatterns = ["Repetition", "Alternation", "Escalation"];
export const continuities = ["Continuous", "Fragmented"];

// Color accent definitions
export const dominantHues = ["Red", "Orange", "Yellow", "Green", "Blue", "Violet", "Neutral"];
export const accentHues = ["Red", "Orange", "Yellow", "Green", "Blue", "Violet", "Complementary"];
export const saturationLevels = ["Desaturated", "Moderate", "Saturated"];

export interface PromptState {
  // Section 1: Subject & Space
  subject: string;
  spaceType: string;
  spatialFeeling: string;
  depthMethod: string;

  // Section 2: Composition & Form
  frameLogic: string;
  lineOrientation: string;
  primaryShape: string;

  // Section 3: Light & Color
  tonalRange: string;
  coincidence: string;
  lightFunction: string;
  dominantHue: string;
  accentHue: string;
  tempBalance: string;
  saturationLevel: string;
  visualIntensity: string;
  visualIdea: string;

  // Section 4: Movement Dynamics
  movementType: string;
  tempo: string;
  path: string;
  quality: string;

  // Section 5: Camera
  cameraMove: string;
  motivation: string;
  startFocus: string;
  endFocus: string;

  // Section 6: Rhythm & Time
  rhythmType: string;
  rhythmPattern: string;
  continuity: string;
}

export const defaultState: PromptState = {
  subject: "A weary detective",
  spaceType: "Deep",
  spatialFeeling: "Open",
  depthMethod: "Perspective",
  frameLogic: "Rule of Thirds",
  lineOrientation: "Diagonal",
  primaryShape: "Triangle",
  tonalRange: "Low-key",
  coincidence: "Non-coincidence of tone",
  lightFunction: "Reveal",
  dominantHue: "Blue",
  accentHue: "Orange",
  tempBalance: "Cool",
  saturationLevel: "Moderate",
  visualIntensity: "High",
  visualIdea: "tension and mystery",
  movementType: "Actual",
  tempo: "Slow",
  path: "Linear",
  quality: "Smooth",
  cameraMove: "Dolly",
  motivation: "Follow",
  startFocus: "a bloody knife on the floor",
  endFocus: "the killer's shadowed face",
  rhythmType: "Regular",
  rhythmPattern: "Escalation",
  continuity: "Continuous",
};

// Generate optimized prompt for video AI (Runway, Sora, Pika)
export function generateVisualsParagraph(state: PromptState): string {
  const spaceDesc = getSpaceDescription(state.spaceType);
  const lightDesc = state.lightFunction === "Reveal" ? "dramatic lighting reveals" : "shadows partially obscure";
  const toneDesc = getToneDescription(state.tonalRange);

  return `${state.subject} in a ${state.spaceType.toLowerCase()} ${state.spatialFeeling.toLowerCase()} space. ${state.frameLogic} composition with ${state.lineOrientation.toLowerCase()} lines and ${state.primaryShape.toLowerCase()} forms. ${toneDesc} lighting, ${lightDesc} the subject. ${state.dominantHue} and ${state.accentHue} color palette, ${state.tempBalance.toLowerCase()} tones, ${state.saturationLevel.toLowerCase()} saturation. ${state.depthMethod} creates depth. ${state.visualIntensity} visual intensity evoking ${state.visualIdea}.`;
}

export function generateMotionParagraph(state: PromptState): string {
  const cameraDesc = getCameraDescription(state.cameraMove);
  const motionDesc = getMotionDescription(state.quality);

  return `${state.movementType} ${state.quality.toLowerCase()} movement at ${state.tempo.toLowerCase()} pace, ${state.path.toLowerCase()} trajectory. ${cameraDesc} camera ${state.motivation.toLowerCase()}s the action, shifting focus from ${state.startFocus} to ${state.endFocus}. ${state.rhythmType} ${state.rhythmPattern.toLowerCase()} rhythm. ${state.continuity} flow throughout the shot.`;
}

// Generate a single combined prompt optimized for video AI
export function generateCombinedPrompt(state: PromptState): string {
  const visual = generateVisualsParagraph(state);
  const motion = generateMotionParagraph(state);
  return `${visual}\n\n${motion}`;
}

// Helper functions for more natural descriptions
function getSpaceDescription(spaceType: string): string {
  switch (spaceType) {
    case "Deep": return "with layered depth";
    case "Flat": return "compressed and graphic";
    case "Limited": return "confined and intimate";
    case "Ambiguous": return "ethereal and dreamlike";
    default: return "";
  }
}

function getToneDescription(tonalRange: string): string {
  switch (tonalRange) {
    case "High-key": return "Bright, high-key";
    case "Low-key": return "Dark, moody low-key";
    case "Full-range": return "Balanced contrast";
    default: return "";
  }
}

function getCameraDescription(cameraMove: string): string {
  switch (cameraMove) {
    case "Static": return "Locked-off static";
    case "Pan": return "Sweeping panning";
    case "Tilt": return "Vertical tilting";
    case "Dolly": return "Intimate dolly";
    case "Crane": return "Elevated crane";
    case "Handheld": return "Kinetic handheld";
    default: return "";
  }
}

function getMotionDescription(quality: string): string {
  switch (quality) {
    case "Smooth": return "fluid";
    case "Abrupt": return "sudden";
    case "Jittery": return "nervous";
    default: return "";
  }
}


import { GoogleGenerativeAI } from "@google/generative-ai";
import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
    try {
        const apiKey = process.env.GEMINI_API_KEY;

        // Check if API key is configured
        if (!apiKey || apiKey === "your_gemini_api_key_here") {
            return NextResponse.json(
                { error: "Gemini API key not configured. Please add your API key to .env.local" },
                { status: 500 }
            );
        }

        const genAI = new GoogleGenerativeAI(apiKey);
        const { action, data } = await request.json();

        const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

        let prompt = "";
        let responseFormat = "";

        switch (action) {
            case "enhance":
                prompt = `You are a cinematic prompt expert. Take this video generation prompt and enhance it with more vivid, cinematic language while keeping the same core meaning. Make it more evocative and professional, like it was written by a film director.

Original prompt:
${data.prompt}

Return ONLY the enhanced prompt text, nothing else. Keep it as two paragraphs - first about visuals, second about motion. Make it rich and evocative but not overly long.`;
                responseFormat = "text";
                break;

            case "filmStyle":
                prompt = `You are a cinematography expert. Based on the film "${data.filmName}", provide cinematic settings that would recreate that film's visual style.

Return a JSON object with EXACTLY these fields (use only the allowed values):
{
  "spaceType": one of ["Deep", "Flat", "Limited", "Ambiguous"],
  "spatialFeeling": one of ["Open", "Closed"],
  "depthMethod": one of ["Perspective", "Overlap", "Size Change", "Aerial Diffusion"],
  "frameLogic": one of ["Centered", "Asymmetrical", "Rule of Thirds", "Golden Ratio"],
  "lineOrientation": one of ["Horizontal", "Vertical", "Diagonal", "Curved"],
  "primaryShape": one of ["Circle", "Triangle", "Square", "Organic"],
  "tonalRange": one of ["High-key", "Low-key", "Full-range"],
  "coincidence": one of ["Coincidence of tone", "Non-coincidence of tone"],
  "lightFunction": one of ["Reveal", "Obscure"],
  "dominantHue": one of ["Red", "Orange", "Yellow", "Green", "Blue", "Violet", "Neutral"],
  "accentHue": one of ["Red", "Orange", "Yellow", "Green", "Blue", "Violet", "Complementary"],
  "tempBalance": one of ["Warm", "Cool", "Neutral"],
  "saturationLevel": one of ["Desaturated", "Moderate", "Saturated"],
  "visualIntensity": one of ["Low", "Medium", "High"],
  "movementType": one of ["Actual", "Relative", "Apparent"],
  "tempo": one of ["Slow", "Moderate", "Fast"],
  "path": one of ["Linear", "Circular", "Erratic"],
  "quality": one of ["Smooth", "Abrupt", "Jittery"],
  "cameraMove": one of ["Static", "Pan", "Tilt", "Dolly", "Crane", "Handheld"],
  "motivation": one of ["Follow", "Reveal", "Conceal", "Observe"],
  "rhythmType": one of ["Regular", "Irregular"],
  "rhythmPattern": one of ["Repetition", "Alternation", "Escalation"],
  "continuity": one of ["Continuous", "Fragmented"],
  "visualIdea": a short phrase describing the film's visual theme,
  "subject": a sample subject fitting the film's style
}

Return ONLY valid JSON, no markdown code blocks or explanation.`;
                responseFormat = "json";
                break;

            case "randomScene":
                prompt = `You are a creative film director. Generate a unique, cinematic scene concept.

Return a JSON object with EXACTLY these fields (use only the allowed values):
{
  "subject": a creative, evocative subject description (e.g., "A lone astronaut drifting through debris"),
  "spaceType": one of ["Deep", "Flat", "Limited", "Ambiguous"],
  "spatialFeeling": one of ["Open", "Closed"],
  "depthMethod": one of ["Perspective", "Overlap", "Size Change", "Aerial Diffusion"],
  "frameLogic": one of ["Centered", "Asymmetrical", "Rule of Thirds", "Golden Ratio"],
  "lineOrientation": one of ["Horizontal", "Vertical", "Diagonal", "Curved"],
  "primaryShape": one of ["Circle", "Triangle", "Square", "Organic"],
  "tonalRange": one of ["High-key", "Low-key", "Full-range"],
  "coincidence": one of ["Coincidence of tone", "Non-coincidence of tone"],
  "lightFunction": one of ["Reveal", "Obscure"],
  "dominantHue": one of ["Red", "Orange", "Yellow", "Green", "Blue", "Violet", "Neutral"],
  "accentHue": one of ["Red", "Orange", "Yellow", "Green", "Blue", "Violet", "Complementary"],
  "tempBalance": one of ["Warm", "Cool", "Neutral"],
  "saturationLevel": one of ["Desaturated", "Moderate", "Saturated"],
  "visualIntensity": one of ["Low", "Medium", "High"],
  "visualIdea": a short phrase describing the scene's theme,
  "movementType": one of ["Actual", "Relative", "Apparent"],
  "tempo": one of ["Slow", "Moderate", "Fast"],
  "path": one of ["Linear", "Circular", "Erratic"],
  "quality": one of ["Smooth", "Abrupt", "Jittery"],
  "cameraMove": one of ["Static", "Pan", "Tilt", "Dolly", "Crane", "Handheld"],
  "motivation": one of ["Follow", "Reveal", "Conceal", "Observe"],
  "startFocus": evocative start focus point,
  "endFocus": evocative end focus point,
  "rhythmType": one of ["Regular", "Irregular"],
  "rhythmPattern": one of ["Repetition", "Alternation", "Escalation"],
  "continuity": one of ["Continuous", "Fragmented"]
}

Be creative and cinematic! Return ONLY valid JSON, no markdown code blocks or explanation.`;
                responseFormat = "json";
                break;

            default:
                return NextResponse.json({ error: "Invalid action" }, { status: 400 });
        }

        const result = await model.generateContent(prompt);
        const response = result.response;
        const text = response.text();

        if (responseFormat === "json") {
            // Clean up potential markdown code blocks
            const cleanJson = text.replace(/```json\n?/g, "").replace(/```\n?/g, "").trim();
            try {
                const parsed = JSON.parse(cleanJson);
                return NextResponse.json({ success: true, data: parsed });
            } catch (parseError) {
                console.error("JSON parse error:", parseError, "Raw text:", text);
                return NextResponse.json({ error: "Failed to parse AI response. Try again.", raw: text }, { status: 500 });
            }
        }

        return NextResponse.json({ success: true, data: text });
    } catch (error) {
        console.error("Gemini API error:", error);
        const errorMessage = error instanceof Error ? error.message : "Unknown error";
        return NextResponse.json(
            { error: `API Error: ${errorMessage}` },
            { status: 500 }
        );
    }
}

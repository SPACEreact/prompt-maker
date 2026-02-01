import { GoogleGenerativeAI } from "@google/generative-ai";
import { NextResponse } from "next/server";

export async function GET() {
    try {
        const apiKey = process.env.GEMINI_API_KEY;

        if (!apiKey || apiKey === "your_gemini_api_key_here") {
            return NextResponse.json({ error: "API key not configured" }, { status: 500 });
        }

        const genAI = new GoogleGenerativeAI(apiKey);

        // Try different models to see which ones work (2026 models)
        const modelsToTest = [
            "gemini-2.5-flash",
            "gemini-2.5-flash-lite",
            "gemini-2.5-pro",
            "gemini-3-flash",
            "gemini-3-pro",
        ];
        const results: { model: string; status: string; error?: string }[] = [];

        for (const modelName of modelsToTest) {
            try {
                const model = genAI.getGenerativeModel({ model: modelName });
                const result = await model.generateContent("Say 'OK' if you work");
                const text = result.response.text();
                results.push({ model: modelName, status: "working", error: undefined });
                // Return immediately when we find a working model
                return NextResponse.json({
                    workingModel: modelName,
                    response: text,
                    allResults: results
                });
            } catch (error) {
                const errorMsg = error instanceof Error ? error.message : "Unknown error";
                results.push({ model: modelName, status: "failed", error: errorMsg });
            }
        }

        return NextResponse.json({
            error: "No working models found",
            allResults: results
        });

    } catch (error) {
        const errorMessage = error instanceof Error ? error.message : "Unknown error";
        return NextResponse.json({ error: errorMessage }, { status: 500 });
    }
}

import { NextRequest, NextResponse } from "next/server";
import { generateWithAI } from "@/lib/ai";
import { buildGeneratePrompt } from "@/lib/prompt";
import { LessonStep } from "@/types/tasks";

export async function POST(req: NextRequest) {
  try {
    const { topic, stepIndex } = await req.json();

    if (!topic || stepIndex === undefined) {
      return NextResponse.json(
        { error: "topic and stepIndex are required" },
        { status: 400 }
      );
    }

    const prompt = buildGeneratePrompt(topic, stepIndex);
    const raw = await generateWithAI(prompt);

    // Parse the JSON response
    let step: LessonStep;
    try {
      const parsed = JSON.parse(raw);
      step = parsed as LessonStep;
    } catch {
      // Try to extract JSON from the response
      const jsonMatch = raw.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        step = JSON.parse(jsonMatch[0]) as LessonStep;
      } else {
        throw new Error("Failed to parse AI response as JSON");
      }
    }

    return NextResponse.json({ step });
  } catch (error) {
    console.error("Generate error:", error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Generation failed" },
      { status: 500 }
    );
  }
}

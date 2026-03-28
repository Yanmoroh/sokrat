import { NextRequest, NextResponse } from "next/server";
import { generateWithAI } from "@/lib/ai";
import { buildGeneratePrompt } from "@/lib/prompt";
import { LessonStep } from "@/types/tasks";
import { DEMO_STEPS } from "@/lib/demo-data";

export async function POST(req: NextRequest) {
  let stepIndex = 0;
  let topic = "";
  let demo = false;

  try {
    const body = await req.json();
    topic = body.topic;
    stepIndex = body.stepIndex;
    demo = body.demo || false;

    if (!topic || stepIndex === undefined) {
      return NextResponse.json(
        { error: "topic and stepIndex are required" },
        { status: 400 }
      );
    }

    // Demo mode: return hardcoded steps
    if (demo || !process.env.ANTHROPIC_API_KEY || process.env.ANTHROPIC_API_KEY === "your_anthropic_api_key_here") {
      const step = DEMO_STEPS[stepIndex % DEMO_STEPS.length];
      return NextResponse.json({ step, demo: true });
    }

    const prompt = buildGeneratePrompt(topic, stepIndex);
    const raw = await generateWithAI(prompt);

    // Parse the JSON response
    let step: LessonStep;
    try {
      const parsed = JSON.parse(raw);
      step = parsed as LessonStep;
    } catch {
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
    // Fallback to demo data on error
    const step = DEMO_STEPS[stepIndex % DEMO_STEPS.length];
    return NextResponse.json({ step, demo: true, fallback: true });
  }
}

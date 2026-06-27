import Anthropic from "@anthropic-ai/sdk";
import { AnalysisResult } from "./types";

const SYSTEM_PROMPT = `You are an expert technical recruiter and career coach specializing in tech roles.
Analyze the resume text provided and return ONLY a valid JSON object with no extra text,
no markdown, no code fences. Use this exact structure:

{
  "score": <integer 0-100 representing overall resume quality>,
  "strengths": [<array of 3-5 strings describing strong points>],
  "gaps": [<array of 3-5 strings describing missing or weak areas>],
  "keywords": [<array of 8-10 relevant technical keywords missing or underrepresented>],
  "summary": "<two sentence overall assessment>",
  "top_recommendation": "<single most impactful improvement the candidate should make>"
}`;

const client = new Anthropic();

export async function analyzeResume(text: string): Promise<AnalysisResult> {
  const message = await client.messages.create({
    model: "claude-sonnet-4-6",
    max_tokens: 1024,
    system: SYSTEM_PROMPT,
    messages: [{ role: "user", content: text }],
  });

  const block = message.content[0];
  if (block.type !== "text") {
    throw new Error("Unexpected response format from AI model.");
  }

  let result: AnalysisResult;
  try {
    result = JSON.parse(block.text) as AnalysisResult;
  } catch {
    throw new Error("Failed to parse AI response as JSON.");
  }

  return result;
}

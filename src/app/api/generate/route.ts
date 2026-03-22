import OpenAI from "openai";
import { NextRequest, NextResponse } from "next/server";

const client = new OpenAI({
  baseURL: "https://api.deepseek.com/v1",
  apiKey: process.env.DEEPSEEK_API_KEY || "",
});

export async function POST(req: NextRequest) {
  try {
    const { awardName, category, eligibilityCriteria, keyAchievements, notableMetrics, testimonials, innovationClaims } = await req.json();
    if (!awardName?.trim()) {
      return NextResponse.json({ error: "Award name is required." }, { status: 400 });
    }

    const completion = await client.chat.completions.create({
      model: "deepseek-chat",
      messages: [
        {
          role: "system",
          content: `You are an expert PR strategist specializing in award nominations. Generate compelling award nomination packages that highlight achievements and stand out to judges.`,
        },
        {
          role: "user",
          content: `Generate a complete award nomination package:

**Award Name:** ${awardName}
**Category:** ${category || "General"}
**Eligibility Criteria:** ${eligibilityCriteria || "Not specified"}
**Key Achievements:** ${keyAchievements || "Not specified"}
**Notable Metrics:** ${notableMetrics || "Not specified"}
**Testimonials Available:** ${testimonials || "Not specified"}
**Innovation Claims:** ${innovationClaims || "Not specified"}

Generate a complete award nomination including:

## Narrative Essay Responses
- Response to main nomination prompt (300-500 words)
- Supporting story response (200-300 words)
- Innovation/disruption narrative (200-300 words)

## Supporting Evidence Checklist
- Required documents and where to submit them
- Metrics to highlight with specific numbers
- Customer quotes to include

## Press Kit References
- Boilerplate bio (125 words)
- Company description
- Key stats for media

## Video Script (if applicable)
- 60-second nominee video script outline
- Key talking points

## Scoring Rubric Self-Assessment
- Rate yourself on each judging criterion (1-5)
- How to address each criterion in your submission
- What judges are looking for

## Category-Specific Tips
- Tips for ${category || "general"} category specifically
- Common mistakes to avoid
- What makes winners stand out

Format everything clearly with ### headers.`,
        },
      ],
      max_tokens: 1600,
      temperature: 0.8,
    });

    const result = completion.choices[0]?.message?.content || "";
    return NextResponse.json({ result });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Generation failed." }, { status: 500 });
  }
}

import OpenAI from "openai";
import { NextRequest, NextResponse } from "next/server";
import { PLAYERS } from "@/lib/players";

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const playerId = body.playerId as string | undefined;

    if (!playerId) {
      return NextResponse.json({ error: "Missing playerId" }, { status: 400 });
    }

    const player = PLAYERS.find((item) => item.id === playerId);

    if (!player) {
      return NextResponse.json({ error: "Player not found" }, { status: 404 });
    }

    const prompt = `
You are generating clues for a cricket guessing game.

Return ONLY valid JSON in exactly this format:
{
  "playerId": "${player.id}",
  "playerName": "${player.name}",
  "acceptedAnswers": ${JSON.stringify([player.name, ...player.aliases])},
  "clues": ["clue 1", "clue 2", "clue 3", "clue 4", "clue 5", "clue 6", "clue 7", "clue 8", "clue 9", "clue 10"]
}

Rules:
- Generate exactly 10 clues.
- Start with harder clues and gradually become easier.
- DO NOT include the exact player name in any clue.
- Keep each clue short and natural.
- Use IPL-relevant facts where possible.
- Use less known ( But factually correct facts) possible.
- If you have no access to the latest data , make sure to mention the available data ( Example "As of March 17 , 2026 This player plays for X Franchise Name")
- Confirm the clues are factually correct. THIS IS VERY IMPORTANT !! 
- Clues should be less opinion based and More Fact Based. ( Avoid stuff like " His IPL career was not succesful" but you can use opinions like "He is well known for his mystery spin bowling/ Game changing perfomance is 2014 final" etc.)

PLAYER DETAILS:
${JSON.stringify(player, null, 2)}

CUSTOM CLUE INSTRUCTIONS:
PASTE_YOUR_CLUE_PROMPT_HERE
`;

    const response = await client.responses.create({
      model: "gpt-5.4-nano",
      input: prompt,
    });

    const text = response.output_text?.trim();

    if (!text) {
      return NextResponse.json({ error: "No clue output returned" }, { status: 500 });
    }

    const parsed = JSON.parse(text);

    if (!Array.isArray(parsed.clues) || parsed.clues.length !== 10) {
      return NextResponse.json({ error: "Invalid clue output" }, { status: 500 });
    }

    return NextResponse.json(parsed);
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "Failed to generate clues" }, { status: 500 });
  }
}
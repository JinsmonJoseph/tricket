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
- Expand the player name for clues. That is , if the player name is MV Boucher , you should generate clues using Mark Boucher as the name rather than unknonw initials of him. 
- Start with harder clues (Less ambigous ones ) and gradually become easier.
- DO NOT include the player's First or Last Name in any clue. ( You can use a letter or count of letters in their first name and last name as part of the clue)
- Use IPL-relevant facts where possible.
- Avoid confusion but be tricky at the same time. Cannot use stuff like "This player has only played for CSK' For Dhoni as he also played for RPS.Cross Check facts before generating clues.
- Use less known ( But factually correct facts) possible.
- Keep the clues short and nice. 
- If you have no access to the latest data , make sure to mention the available data ( Example "As of March 17 , 2026 This player plays for X Franchise Name")
- Confirm the clues are factually correct. THIS IS VERY IMPORTANT !! 
- Clues should be less opinion based and More Fact Based. ( Avoid stuff like " His IPL career was not succesful" but you can use opinions like "He is well known for his mystery spin bowling/ Game changing perfomance is 2014 final" etc.)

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
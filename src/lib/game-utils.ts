import { PLAYERS } from "@/lib/players";

export function normalizeName(value: string) {
  return value.trim().toLowerCase().replace(/\s+/g, " ");
}

export function getSuggestions(query: string) {
  const q = normalizeName(query);
  if (!q) return [];

  return PLAYERS.filter((player) => {
    const names = [player.name, ...player.aliases];
    return names.some((name) => normalizeName(name).includes(q));
  }).slice(0, 8);
}

export function isCorrectAnswer(input: string, acceptedAnswers: string[]) {
  const normalized = normalizeName(input);
  return acceptedAnswers.some((answer) => normalizeName(answer) === normalized);
}

export function chooseRandomPlayer(excludedIds: string[]) {
  const available = PLAYERS.filter((player) => !excludedIds.includes(player.id));
  if (!available.length) return null;
  const index = Math.floor(Math.random() * available.length);
  return available[index];
}

export function calculateRoundScore(timeSpentMs: number, cluesUsed: number) {
  const seconds = Math.max(1, Math.floor(timeSpentMs / 1000));
  const speedScore = Math.max(20, 120 - seconds * 2);
  const clueBonus = Math.max(10, 70 - (cluesUsed - 1) * 15);
  return speedScore + clueBonus;
}

export function getTodayKey() {
  return new Date().toISOString().slice(0, 10);
}
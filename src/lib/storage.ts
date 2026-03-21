import type { ScoreEntry } from "@/types/game";
import { getTodayKey } from "@/lib/game-utils";

const USERNAME_KEY = "tricket.username";
const SCORES_KEY = "tricket.scores";

export function getSavedUsername() {
  if (typeof window === "undefined") return "";
  return localStorage.getItem(USERNAME_KEY) || "";
}

export function saveUsername(name: string) {
  if (typeof window === "undefined") return;
  localStorage.setItem(USERNAME_KEY, name);
}

export function getScores(): ScoreEntry[] {
  if (typeof window === "undefined") return [];
  const raw = localStorage.getItem(SCORES_KEY);
  if (!raw) return [];

  try {
    return JSON.parse(raw) as ScoreEntry[];
  } catch {
    return [];
  }
}

export function saveFinalScore(username: string, score: number) {
  if (typeof window === "undefined") return;

  const nextScore: ScoreEntry = {
    id: crypto.randomUUID(),
    username,
    score,
    playedAt: new Date().toISOString(),
    dateKey: getTodayKey(),
  };

  const scores = getScores();
  scores.push(nextScore);
  localStorage.setItem(SCORES_KEY, JSON.stringify(scores));
}

export function getHighestScoreToday() {
  const today = getTodayKey();
  const todayScores = getScores().filter((score) => score.dateKey === today);
  if (!todayScores.length) return null;
  return Math.max(...todayScores.map((score) => score.score));
}
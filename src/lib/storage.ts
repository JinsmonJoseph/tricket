export type ScoreEntry = {
    id: string;
    username: string;
    score: number;
    playedAt: string;
    dateKey: string; // YYYY-MM-DD
  };
  
  const USERNAME_KEY = "tricket.username";
  const SCORES_KEY = "tricket.scores";
  
  export function getSavedUsername(): string | null {
    if (typeof window === "undefined") return null;
    return localStorage.getItem(USERNAME_KEY);
  }
  
  export function saveUsername(username: string) {
    if (typeof window === "undefined") return;
    localStorage.setItem(USERNAME_KEY, username.trim());
  }
  
  export function getScores(): ScoreEntry[] {
    if (typeof window === "undefined") return [];
    const raw = localStorage.getItem(SCORES_KEY);
    if (!raw) return [];
  
    try {
      const parsed = JSON.parse(raw) as ScoreEntry[];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }
  
  export function saveScore(entry: ScoreEntry) {
    if (typeof window === "undefined") return;
    const scores = getScores();
    scores.push(entry);
    localStorage.setItem(SCORES_KEY, JSON.stringify(scores));
  }
  
  export function getTodayKey() {
    return new Date().toISOString().slice(0, 10);
  }
  
  export function getHighestScoreForToday(): number | null {
    const today = getTodayKey();
    const todayScores = getScores().filter((s) => s.dateKey === today);
    if (!todayScores.length) return null;
    return Math.max(...todayScores.map((s) => s.score));
  }
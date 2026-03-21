export type PlayerRecord = {
    id: string;
    name: string;
    aliases: string[];
    teams: string[];
    role?: string;
    country?: string;
    matchCount: number;
  };
  
  export type CluePack = {
    playerId: string;
    playerName: string;
    acceptedAnswers: string[];
    clues: string[];
  };
  
  export type ScoreEntry = {
    id: string;
    username: string;
    score: number;
    playedAt: string;
    dateKey: string;
  };
"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import AppShell from "@/components/app-shell";
import type { CluePack } from "@/types/game";
import {
  calculateRoundScore,
  chooseRandomPlayer,
  getSuggestions,
  isCorrectAnswer,
} from "@/lib/game-utils";
import { getSavedUsername, saveFinalScore } from "@/lib/storage";

type GameStatus = "loading" | "playing" | "round-summary" | "game-over";

export default function SoloPlayPage() {
  const [username, setUsername] = useState("");
  const [score, setScore] = useState(0);
  const [round, setRound] = useState(1);
  const [status, setStatus] = useState<GameStatus>("loading");
  const [usedPlayerIds, setUsedPlayerIds] = useState<string[]>([]);
  const [cluePack, setCluePack] = useState<CluePack | null>(null);
  const [clueIndex, setClueIndex] = useState(0);
  const [guess, setGuess] = useState("");
  const [timerMs, setTimerMs] = useState(0);
  const [timerPaused, setTimerPaused] = useState(false);
  const [adSecondsLeft, setAdSecondsLeft] = useState(10);
  const [roundSummary, setRoundSummary] = useState<{
    playerName: string;
    timeSpentMs: number;
    cluesUsed: number;
    scoreDelta: number;
  } | null>(null);

  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const adTimerRef = useRef<NodeJS.Timeout | null>(null);

  const suggestions = useMemo(() => getSuggestions(guess), [guess]);

  useEffect(() => {
    setUsername(getSavedUsername() || "Player");
  }, []);

  useEffect(() => {
    startRound([]);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (status !== "playing" || timerPaused) return;

    timerRef.current = setInterval(() => {
      setTimerMs((prev) => prev + 100);
    }, 100);

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [status, timerPaused]);

  useEffect(() => {
    if (status !== "round-summary") return;

    setAdSecondsLeft(10);

    adTimerRef.current = setInterval(() => {
      setAdSecondsLeft((prev) => {
        if (prev <= 1) {
          if (adTimerRef.current) clearInterval(adTimerRef.current);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => {
      if (adTimerRef.current) clearInterval(adTimerRef.current);
    };
  }, [status]);

  async function startRound(existingUsedIds: string[]) {
    setStatus("loading");
    setGuess("");
    setClueIndex(0);
    setTimerMs(0);
    setTimerPaused(true);
    setRoundSummary(null);
    setCluePack(null);

    const player = chooseRandomPlayer(existingUsedIds);

    if (!player) {
      saveFinalScore(username || "Player", score);
      setStatus("game-over");
      return;
    }

    try {
      const res = await fetch("/api/clues", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ playerId: player.id }),
      });

      if (!res.ok) {
        const errorData = await res.json().catch(() => null);
        throw new Error(
          errorData?.details || errorData?.error || "Failed to generate clues"
        );
      }

      const data: CluePack = await res.json();
      setCluePack(data);
      setUsedPlayerIds(existingUsedIds);
      setTimerPaused(false);
      setStatus("playing");
    } catch (error) {
      console.error(error);
      alert(
        error instanceof Error
          ? error.message
          : "Could not generate clues for this round."
      );
      saveFinalScore(username || "Player", score);
      setStatus("game-over");
    }
  }

  function handleSubmit() {
    if (!cluePack || !guess.trim()) return;

    const correct = isCorrectAnswer(guess, cluePack.acceptedAnswers);

    if (!correct) {
      setTimerPaused(true);
      saveFinalScore(username || "Player", score);
      setStatus("game-over");
      return;
    }

    const cluesUsed = clueIndex + 1;
    const scoreDelta = calculateRoundScore(timerMs, cluesUsed);

    setScore((prev) => prev + scoreDelta);
    setTimerPaused(true);
    setRoundSummary({
      playerName: cluePack.playerName,
      timeSpentMs: timerMs,
      cluesUsed,
      scoreDelta,
    });
    setStatus("round-summary");
  }

  function handleAnotherClue() {
    if (!cluePack) return;
    if (clueIndex >= cluePack.clues.length - 1) return;

    setTimerPaused(true);

    setTimeout(() => {
      setClueIndex((prev) => prev + 1);
      setTimerPaused(false);
    }, 400);
  }

  function handleNextRound() {
    if (!cluePack) return;
    const nextUsedIds = [...usedPlayerIds, cluePack.playerId];
    setUsedPlayerIds(nextUsedIds);
    setRound((prev) => prev + 1);
    startRound(nextUsedIds);
  }

  function handleEndGame() {
    saveFinalScore(username || "Player", score);
    setStatus("game-over");
  }

  function handlePlayAgain() {
    setScore(0);
    setRound(1);
    setUsedPlayerIds([]);
    startRound([]);
  }

  const currentClue =
    status === "loading"
      ? "Generating clue..."
      : cluePack?.clues?.[clueIndex] || "Generating clue...";

  return (
    <AppShell>
      <section className="mx-auto flex h-full w-full max-w-[560px] flex-col justify-center">
        <div className="mb-4 rounded-2xl border border-slate-200 bg-white p-3 shadow-sm">
          <div className="flex items-center justify-between gap-2">
            <div className="rounded-xl bg-slate-50 px-3 py-2">
              <p className="text-[11px] font-semibold uppercase tracking-wide text-slate-500">
                Score
              </p>
              <p className="text-lg font-extrabold text-slate-800">{score}</p>
            </div>

            <div className="rounded-xl bg-slate-50 px-3 py-2">
              <p className="text-[11px] font-semibold uppercase tracking-wide text-slate-500">
                Round
              </p>
              <p className="text-lg font-extrabold text-slate-800">{round}</p>
            </div>

            <div className="rounded-xl bg-[#1657B8] px-3 py-2 text-white">
              <p className="text-[11px] font-semibold uppercase tracking-wide text-white/80">
                Timer
              </p>
              <p className="text-lg font-extrabold">{(timerMs / 1000).toFixed(1)}s</p>
            </div>
          </div>
        </div>

        {(status === "loading" || status === "playing") && (
          <div className="rounded-2xl bg-slate-50 p-5 shadow-sm">
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#1657B8]">
              Clue {clueIndex + 1} / 10
            </p>

            <div className="mt-4 rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-100">
              <p className="text-base font-bold leading-7 text-slate-800 sm:text-lg">
                {currentClue}
              </p>
            </div>

            <div className="mt-5">
              <label className="mb-2 block text-sm font-semibold text-slate-700">
                Guess the player
              </label>

              <input
                value={guess}
                onChange={(e) => setGuess(e.target.value)}
                className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm outline-none focus:border-[#1657B8] sm:text-base"
                placeholder="Type player name"
                list="player-suggestions"
              />

              <datalist id="player-suggestions">
                {suggestions.map((player) => (
                  <option key={player.id} value={player.name} />
                ))}
              </datalist>
            </div>

            <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
              <button
                onClick={handleSubmit}
                disabled={status === "loading"}
                className="rounded-xl bg-[#1657B8] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#124a9f] disabled:opacity-50 sm:text-base"
              >
                Submit Answer
              </button>

              <button
                onClick={handleAnotherClue}
                disabled={status === "loading" || clueIndex >= 9}
                className="rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-bold text-slate-700 transition hover:bg-slate-50 disabled:opacity-50 sm:text-base"
              >
                Get Another Clue
              </button>
            </div>
          </div>
        )}

        {status === "round-summary" && roundSummary && (
          <div className="rounded-2xl bg-slate-50 p-5 shadow-sm">
            <h2 className="text-center text-2xl font-extrabold text-[#1657B8]">
              Correct!
            </h2>

            <div className="mt-4 rounded-2xl bg-white p-5 text-center shadow-sm">
              <p className="text-lg font-bold text-slate-800">
                {roundSummary.playerName}
              </p>
              <p className="mt-2 text-sm text-slate-600">
                Time: {(roundSummary.timeSpentMs / 1000).toFixed(1)}s
              </p>
              <p className="text-sm text-slate-600">
                Clues used: {roundSummary.cluesUsed}
              </p>
              <p className="mt-3 text-2xl font-extrabold text-slate-900">
                +{roundSummary.scoreDelta}
              </p>
            </div>

            <div className="mt-4 rounded-2xl border border-dashed border-slate-300 bg-white px-4 py-6 text-center">
              <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                10-second Ad Placeholder
              </p>
              <p className="mt-1 text-sm text-slate-600">
                Continue in {adSecondsLeft}s
              </p>
            </div>

            <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
              <button
                onClick={handleEndGame}
                disabled={adSecondsLeft > 0}
                className="rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-bold text-slate-700 transition hover:bg-slate-50 disabled:opacity-50 sm:text-base"
              >
                End Game
              </button>

              <button
                onClick={handleNextRound}
                disabled={adSecondsLeft > 0}
                className="rounded-xl bg-[#1657B8] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#124a9f] disabled:opacity-50 sm:text-base"
              >
                Next Round
              </button>
            </div>
          </div>
        )}

        {status === "game-over" && (
          <div className="rounded-2xl bg-slate-50 p-5 text-center shadow-sm">
            <h2 className="text-2xl font-extrabold text-[#1657B8]">Game Over</h2>
            <p className="mt-3 text-lg font-semibold text-slate-700">Final Score</p>
            <p className="mt-1 text-4xl font-extrabold text-slate-900">{score}</p>

            <button
              onClick={handlePlayAgain}
              className="mt-5 rounded-xl bg-[#1657B8] px-6 py-3 text-sm font-bold text-white transition hover:bg-[#124a9f] sm:text-base"
            >
              Play Again
            </button>
          </div>
        )}
      </section>
    </AppShell>
  );
}
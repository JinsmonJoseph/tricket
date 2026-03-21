"use client";

import { useEffect, useState } from "react";
import { getHighestScoreForToday } from "@/lib/storage";

export function ScoreBanner() {
  const [score, setScore] = useState<number | null>(null);

  useEffect(() => {
    setScore(getHighestScoreForToday());
  }, []);

  return (
    <div className="mt-6 w-full border-t border-slate-200 pt-4 text-center">
      {score === null ? (
        <p className="text-lg font-semibold text-slate-700">No scores yet</p>
      ) : (
        <p className="text-lg font-semibold text-slate-700">
          Highest Score <span className="text-3xl font-extrabold">{score}</span>
        </p>
      )}
    </div>
  );
}
"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import AppShell from "@/components/app-shell";
import { getHighestScoreToday } from "@/lib/storage";

export default function HomePage() {
  const [highestScore, setHighestScore] = useState<number | null>(null);

  useEffect(() => {
    setHighestScore(getHighestScoreToday());
  }, []);

  return (
    <AppShell>
      <section className="mx-auto flex h-full w-full max-w-[540px] flex-col items-center justify-center">
        <div className="w-full">
          <Image
            src="/tricket-hero.png"
            alt="Guess the player hero image"
            width={1200}
            height={800}
            priority
            className="mx-auto h-auto w-full max-w-[250px] object-contain sm:max-w-[320px] md:max-w-[380px]"
          />
        </div>

        <h2 className="mt-3 text-center text-[1.35rem] font-extrabold leading-tight text-slate-800 sm:text-2xl md:text-[2.2rem]">
          Test Your IPL Knowledge!
        </h2>

        <div className="mt-5 grid w-full max-w-[420px] grid-cols-1 gap-3 md:grid-cols-2">
          <Link
            href="/solo/start"
            className="rounded-xl bg-[#1657B8] px-4 py-3.5 text-center text-white shadow-md transition hover:bg-[#124a9f]"
          >
            <div className="text-lg font-extrabold leading-tight sm:text-xl">
              Start Playing
            </div>
            <div className="mt-1 text-[11px] font-semibold opacity-95 sm:text-xs">
              Solo Quiz Mode
            </div>
          </Link>

          <button
            type="button"
            disabled
            className="cursor-not-allowed rounded-xl bg-[#1657B8] px-4 py-3.5 text-center text-white opacity-90 shadow-md"
          >
            <div className="text-lg font-extrabold leading-tight sm:text-xl">
              Create Multiplayer Game
            </div>
            <div className="mt-1 text-[11px] font-semibold opacity-95 sm:text-xs">
              Play with Friends
            </div>
          </button>
        </div>

        <Link
          href="/how-to-play"
          className="mt-4 text-sm font-semibold text-[#1657B8] underline underline-offset-4"
        >
          How to play
        </Link>

        <div className="mt-5 w-full max-w-[420px] border-t border-slate-200 pt-4 text-center">
          {highestScore === null ? (
            <p className="text-sm font-semibold text-slate-700 sm:text-base">
              No scores yet
            </p>
          ) : (
            <p className="text-sm font-semibold text-slate-700 sm:text-base">
              Highest Score{" "}
              <span className="text-2xl font-extrabold text-slate-900">
                {highestScore}
              </span>
            </p>
          )}
        </div>
      </section>
    </AppShell>
  );
}
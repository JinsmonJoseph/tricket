"use client";

import AppShell from "@/components/app-shell";

export default function SoloPlayPage() {
  return (
    <AppShell>
      <section className="mx-auto flex h-full w-full max-w-[560px] flex-col justify-center">
        <div className="mb-4 rounded-2xl border border-slate-200 bg-white p-3 shadow-sm">
          <div className="flex items-center justify-between gap-3">
            <div className="rounded-xl bg-slate-50 px-4 py-2">
              <p className="text-[11px] font-semibold uppercase tracking-wide text-slate-500">
                Score
              </p>
              <p className="text-lg font-extrabold text-slate-800">0</p>
            </div>

            <div className="rounded-xl bg-slate-50 px-4 py-2">
              <p className="text-[11px] font-semibold uppercase tracking-wide text-slate-500">
                Round
              </p>
              <p className="text-lg font-extrabold text-slate-800">1</p>
            </div>

            <div className="rounded-xl bg-[#1657B8] px-4 py-2 text-white">
              <p className="text-[11px] font-semibold uppercase tracking-wide text-white/80">
                Timer
              </p>
              <p className="text-lg font-extrabold">30s</p>
            </div>
          </div>
        </div>

        <div className="rounded-2xl bg-slate-50 p-5 shadow-sm">
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#1657B8] sm:text-xs">
            Clue
          </p>

          <div className="mt-4 rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-100">
            <p className="text-base font-bold leading-7 text-slate-800 sm:text-lg">
              Your first clue will appear here.
            </p>
          </div>

          <div className="mt-5">
            <label className="mb-2 block text-sm font-semibold text-slate-700">
              Guess the player
            </label>
            <input
              className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm outline-none focus:border-[#1657B8] sm:text-base"
              placeholder="Type player name"
            />
          </div>

          <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
            <button className="rounded-xl bg-[#1657B8] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#124a9f] sm:text-base">
              Submit Answer
            </button>
            <button className="rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-bold text-slate-700 transition hover:bg-slate-50 sm:text-base">
              Get Another Clue
            </button>
          </div>
        </div>
      </section>
    </AppShell>
  );
}
"use client";

import AppShell from "@/components/app-shell";

export default function SoloPlayPage() {
  return (
    <AppShell>
      <section className="mx-auto mt-5 w-full max-w-4xl sm:mt-6">
        <div className="sticky top-3 z-10 mb-4 rounded-2xl border border-slate-200 bg-white/95 p-3 shadow-sm backdrop-blur sm:top-4 sm:p-4">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center justify-between gap-3 sm:justify-start">
              <div className="rounded-xl bg-slate-50 px-4 py-2">
                <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                  Score
                </p>
                <p className="text-lg font-extrabold text-slate-800 sm:text-xl">0</p>
              </div>

              <div className="rounded-xl bg-slate-50 px-4 py-2">
                <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                  Round
                </p>
                <p className="text-lg font-extrabold text-slate-800 sm:text-xl">1</p>
              </div>
            </div>

            <div className="rounded-xl bg-[#1657B8] px-4 py-2 text-white">
              <p className="text-xs font-semibold uppercase tracking-wide text-white/80">
                Timer
              </p>
              <p className="text-lg font-extrabold sm:text-xl">30s</p>
            </div>
          </div>
        </div>

        <div className="rounded-2xl bg-slate-50 p-5 shadow-sm sm:p-6 md:p-8">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#1657B8] sm:text-sm">
            Clue
          </p>

          <div className="mt-4 rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-100 sm:p-6">
            <p className="text-base font-bold leading-7 text-slate-800 sm:text-lg md:text-xl">
              Your first clue will appear here.
            </p>
          </div>

          <div className="mt-6">
            <label className="mb-2 block text-sm font-semibold text-slate-700">
              Guess the player
            </label>
            <input
              className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-base outline-none focus:border-[#1657B8]"
              placeholder="Type player name"
            />
          </div>

          <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
            <button className="rounded-xl bg-[#1657B8] px-6 py-3.5 text-base font-bold text-white transition hover:bg-[#124a9f]">
              Submit Answer
            </button>
            <button className="rounded-xl border border-slate-300 bg-white px-6 py-3.5 text-base font-bold text-slate-700 transition hover:bg-slate-50">
              Get Another Clue
            </button>
          </div>

          <div className="mt-6 rounded-2xl border border-dashed border-slate-300 bg-white px-4 py-4 text-center">
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
              Fixed Ad Area
            </p>
            <p className="mt-1 text-sm text-slate-600 sm:text-base">
              Small ad banner placeholder
            </p>
          </div>
        </div>
      </section>
    </AppShell>
  );
}
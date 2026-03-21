import Link from "next/link";
import AppShell from "@/components/app-shell";

export default function HowToPlayPage() {
  return (
    <AppShell>
      <section className="mx-auto flex h-full w-full max-w-[540px] flex-col justify-center">
        <h2 className="text-center text-2xl font-extrabold text-[#1657B8] sm:text-3xl">
          How to Play
        </h2>

        <div className="mt-5 rounded-2xl bg-slate-50 p-5">
          <div className="space-y-4 text-sm text-slate-700 sm:text-base">
            <p>1. Start a solo game and enter your username.</p>
            <p>2. Read the clue and guess the player.</p>
            <p>3. Type the player name or request another clue.</p>
            <p>4. Faster answers and fewer clues will earn better scores.</p>
            <p>5. A wrong answer ends the game.</p>
          </div>

          <div className="mt-6 flex justify-center">
            <Link
              href="/"
              className="rounded-xl bg-[#1657B8] px-5 py-3 text-sm font-bold text-white"
            >
              Back to Home
            </Link>
          </div>
        </div>
      </section>
    </AppShell>
  );
}
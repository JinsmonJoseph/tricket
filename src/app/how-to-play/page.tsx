import Link from "next/link";

export default function HowToPlayPage() {
  return (
    <main className="min-h-screen bg-[#efefef] px-4 py-8">
      <div className="mx-auto max-w-3xl rounded-[24px] border border-slate-200 bg-white p-8 shadow-lg">
        <h1 className="text-3xl font-extrabold text-[#1657B8]">How to Play</h1>

        <div className="mt-6 space-y-4 text-slate-700">
          <p>1. Start a solo game and enter your username.</p>
          <p>2. Read the clue and guess the player.</p>
          <p>3. Type the player name or request another clue.</p>
          <p>4. Faster answers and fewer clues will earn better scores.</p>
          <p>5. A wrong answer ends the game.</p>
        </div>

        <Link
          href="/"
          className="mt-8 inline-block rounded-xl bg-[#1657B8] px-5 py-3 font-bold text-white"
        >
          Back to Home
        </Link>
      </div>
    </main>
  );
}
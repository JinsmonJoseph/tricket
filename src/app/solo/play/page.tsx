import Image from "next/image";

export default function SoloPlayPage() {
  return (
    <main className="min-h-screen bg-[#efefef] px-4 py-8">
      <div className="mx-auto max-w-4xl rounded-[24px] border border-slate-200 bg-white p-8 shadow-lg">
        <div className="flex items-center justify-center gap-3">
          <Image
            src="/tricket-bulb.png"
            alt="Tricket bulb logo"
            width={56}
            height={56}
            className="h-[48px] w-auto"
          />
          <div>
            <h1 className="text-3xl font-extrabold text-[#1657B8]">Tricket</h1>
            <p className="text-sm font-medium text-slate-600">IPL Trivia Game</p>
          </div>
        </div>

        <div className="mt-6 h-px w-full bg-slate-200" />

        <div className="mt-6 flex items-center justify-between">
          <p className="text-lg font-bold text-slate-700">Score: 0</p>
          <p className="text-lg font-bold text-slate-700">Time: 30</p>
        </div>

        <div className="mt-8 rounded-2xl bg-slate-50 p-6">
          <p className="text-sm font-semibold uppercase tracking-wide text-[#1657B8]">
            Clue
          </p>
          <p className="mt-3 text-xl font-bold text-slate-800">
            Your first clue will appear here.
          </p>
        </div>

        <div className="mt-6 space-y-4">
          <input
            className="w-full rounded-xl border border-slate-300 px-4 py-3"
            placeholder="Type player name"
          />

          <div className="flex flex-col gap-3 sm:flex-row">
            <button className="rounded-xl bg-[#1657B8] px-6 py-3 font-bold text-white">
              Submit Answer
            </button>
            <button className="rounded-xl border border-slate-300 px-6 py-3 font-bold text-slate-700">
              Get Another Clue
            </button>
          </div>
        </div>
      </div>
    </main>
  );
}
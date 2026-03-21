import Image from "next/image";
import Link from "next/link";
import AppShell from "@/components/app-shell";

export default function HomePage() {
  const highestScore = null;

  return (
    <AppShell>
      <section className="mx-auto mt-5 flex w-full max-w-4xl flex-col items-center sm:mt-6 md:mt-7">
        <div className="w-full">
          <Image
            src="/tricket-hero.png"
            alt="Guess the player hero image"
            width={1400}
            height={900}
            priority
            className="mx-auto h-auto w-full max-w-[310px] object-contain sm:max-w-[430px] md:max-w-[560px] lg:max-w-[720px]"
          />
        </div>

        <h2 className="mt-2 text-center text-[1.45rem] font-extrabold leading-tight text-slate-800 sm:mt-3 sm:text-2xl md:text-3xl lg:text-5xl">
          Test Your IPL Knowledge!
        </h2>

        <div className="mt-5 grid w-full max-w-3xl grid-cols-1 gap-3 sm:mt-6 sm:gap-4 md:grid-cols-2">
          <Link
            href="/solo/start"
            className="rounded-xl bg-[#1657B8] px-4 py-4 text-center text-white shadow-md transition hover:bg-[#124a9f] active:scale-[0.99] sm:px-5 sm:py-5"
          >
            <div className="text-xl font-extrabold leading-tight sm:text-2xl lg:text-[2rem]">
              Start Playing
            </div>
            <div className="mt-1 text-xs font-semibold opacity-95 sm:text-sm">
              Solo Quiz Mode
            </div>
          </Link>

          <button
            type="button"
            disabled
            className="cursor-not-allowed rounded-xl bg-[#1657B8] px-4 py-4 text-center text-white opacity-90 shadow-md sm:px-5 sm:py-5"
          >
            <div className="text-lg font-extrabold leading-tight sm:text-2xl lg:text-[2rem]">
              Create Multiplayer Game
            </div>
            <div className="mt-1 text-xs font-semibold opacity-95 sm:text-sm">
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

        <div className="mt-5 w-full max-w-3xl border-t border-slate-200 pt-4 text-center">
          {highestScore === null ? (
            <p className="text-base font-semibold text-slate-700 sm:text-lg md:text-xl">
              No scores yet
            </p>
          ) : (
            <p className="text-base font-semibold text-slate-700 sm:text-lg md:text-xl">
              Highest Score{" "}
              <span className="text-2xl font-extrabold text-slate-900 sm:text-3xl">
                {highestScore}
              </span>
            </p>
          )}
        </div>
      </section>
    </AppShell>
  );
}
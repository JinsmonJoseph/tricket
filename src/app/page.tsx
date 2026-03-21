import Image from "next/image";
import Link from "next/link";

export default function HomePage() {
  const highestScore = null;

  return (
    <main className="min-h-screen bg-[#efefef] px-4 py-6 md:px-8">
      <div className="mx-auto max-w-5xl rounded-[28px] border border-slate-300 bg-white px-5 py-6 shadow-lg md:px-10 md:py-8">
        <header className="flex flex-col items-center">
          <div className="flex items-center gap-3 md:gap-4">
            <Image
              src="/tricket-bulb.png"
              alt="Tricket bulb logo"
              width={84}
              height={84}
              priority
              className="h-[58px] w-auto md:h-[84px]"
            />

            <div className="leading-none">
              <h1 className="text-[3rem] font-extrabold tracking-tight text-[#1657B8] md:text-[4.6rem]">
                Tricket
              </h1>
              <p className="mt-2 text-center text-base font-medium text-slate-700 md:text-[1.05rem]">
                IPL Trivia Game
              </p>
            </div>
          </div>

          <div className="mt-6 h-px w-full bg-slate-200" />
        </header>

        <section className="mx-auto mt-6 flex max-w-3xl flex-col items-center">
          <Image
            src="/tricket-hero.png"
            alt="Guess the player hero image"
            width={1400}
            height={900}
            priority
            className="h-auto w-full max-w-[760px] object-contain"
          />

          <h2 className="mt-3 text-center text-2xl font-extrabold text-slate-800 md:text-4xl">
            Test Your IPL Knowledge!
          </h2>

          <div className="mt-6 grid w-full max-w-2xl gap-4 md:grid-cols-2">
            <Link
              href="/solo/start"
              className="rounded-xl bg-[#1657B8] px-6 py-5 text-center text-white shadow-md transition hover:bg-[#124a9f]"
            >
              <div className="text-[1.85rem] font-extrabold leading-tight">
                Start Playing
              </div>
              <div className="mt-1 text-sm font-semibold opacity-95">
                Solo Quiz Mode
              </div>
            </Link>

            <button
              type="button"
              disabled
              className="cursor-not-allowed rounded-xl bg-[#1657B8] px-6 py-5 text-center text-white opacity-90 shadow-md"
            >
              <div className="text-[1.6rem] font-extrabold leading-tight md:text-[1.85rem]">
                Create Multiplayer Game
              </div>
              <div className="mt-1 text-sm font-semibold opacity-95">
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

          <div className="mt-5 w-full max-w-2xl border-t border-slate-200 pt-4 text-center">
            {highestScore === null ? (
              <p className="text-xl font-semibold text-slate-700">
                No scores yet
              </p>
            ) : (
              <p className="text-xl font-semibold text-slate-700">
                Highest Score{" "}
                <span className="text-3xl font-extrabold text-slate-900">
                  {highestScore}
                </span>
              </p>
            )}
          </div>
        </section>
      </div>
    </main>
  );
}
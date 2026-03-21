import Image from "next/image";
import Link from "next/link";
import { ReactNode } from "react";

type AppShellProps = {
  children: ReactNode;
  showHeader?: boolean;
  showDivider?: boolean;
};

export default function AppShell({
  children,
  showHeader = true,
  showDivider = true,
}: AppShellProps) {
  return (
    <main className="min-h-screen bg-[#ececec] px-3 py-4 sm:px-4 sm:py-6">
      <div className="mx-auto flex min-h-[calc(100vh-2rem)] w-full max-w-[760px] flex-col rounded-[24px] border border-slate-200 bg-white shadow-lg sm:min-h-[820px]">
        {showHeader && (
          <header className="flex flex-col items-center px-4 pt-5 sm:px-6 sm:pt-6">
            <Link href="/" className="flex items-center gap-2.5 sm:gap-3">
              <Image
                src="/tricket-bulb.png"
                alt="Tricket bulb logo"
                width={72}
                height={72}
                priority
                className="h-[42px] w-auto sm:h-[52px] md:h-[58px]"
              />
              <div className="leading-none">
                <h1 className="text-[2rem] font-extrabold tracking-tight text-[#1657B8] sm:text-[2.7rem] md:text-[3.2rem]">
                  Tricket
                </h1>
                <p className="mt-1 text-center text-[0.72rem] font-medium text-slate-700 sm:text-xs md:text-sm">
                  IPL Trivia Game
                </p>
              </div>
            </Link>

            {showDivider && (
              <div className="mt-4 h-px w-full bg-slate-200 sm:mt-5" />
            )}
          </header>
        )}

        <div className="flex-1 px-4 py-4 sm:px-6 sm:py-5">{children}</div>

        <div className="border-t border-slate-200 px-4 py-3 sm:px-6 sm:py-4">
          <div className="flex h-[60px] w-full items-center justify-center rounded-xl border border-dashed border-slate-300 bg-slate-50 text-center">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-wide text-slate-500 sm:text-xs">
                Banner Ad Placeholder
              </p>
              <p className="mt-1 text-xs text-slate-600 sm:text-sm">
                Reserved fixed bottom banner area
              </p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
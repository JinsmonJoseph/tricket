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
    <main className="min-h-screen bg-[#ececec] px-3 py-3 sm:px-4 sm:py-5 md:px-6 md:py-8">
      <div className="mx-auto w-full max-w-6xl rounded-[20px] border border-slate-200 bg-white px-4 py-4 shadow-lg sm:rounded-[24px] sm:px-6 sm:py-6 md:px-8 md:py-8 lg:px-10">
        {showHeader && (
          <>
            <header className="flex flex-col items-center">
              <Link href="/" className="flex items-center gap-2 sm:gap-3 md:gap-4">
                <Image
                  src="/tricket-bulb.png"
                  alt="Tricket bulb logo"
                  width={88}
                  height={88}
                  priority
                  className="h-[44px] w-auto sm:h-[54px] md:h-[68px] lg:h-[80px]"
                />
                <div className="leading-none">
                  <h1 className="text-[1.9rem] font-extrabold tracking-tight text-[#1657B8] sm:text-[2.5rem] md:text-[3.4rem] lg:text-[4.4rem]">
                    Tricket
                  </h1>
                  <p className="mt-1 text-center text-[0.72rem] font-medium text-slate-700 sm:text-xs md:mt-2 md:text-sm lg:text-base">
                    IPL Trivia Game
                  </p>
                </div>
              </Link>

              {showDivider && <div className="mt-4 h-px w-full bg-slate-200 sm:mt-5 md:mt-6" />}
            </header>
          </>
        )}

        {children}
      </div>
    </main>
  );
}
"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function SoloStartPage() {
  const router = useRouter();
  const [savedName, setSavedName] = useState<string | null>(null);
  const [name, setName] = useState("");

  useEffect(() => {
    const found = localStorage.getItem("tricket.username");
    if (found) {
      setSavedName(found);
      setName(found);
    }
  }, []);

  const handleContinue = () => {
    const trimmed = name.trim();
    if (!trimmed) return;
    localStorage.setItem("tricket.username", trimmed);
    router.push("/solo/play");
  };

  return (
    <main className="min-h-screen bg-[#efefef] px-4 py-8">
      <div className="mx-auto max-w-3xl rounded-[24px] border border-slate-200 bg-white p-8 shadow-lg">
        <div className="flex items-center justify-center gap-3">
          <Image
            src="/tricket-bulb.png"
            alt="Tricket bulb logo"
            width={64}
            height={64}
            className="h-[52px] w-auto"
          />
          <div>
            <h1 className="text-4xl font-extrabold text-[#1657B8]">Tricket</h1>
            <p className="text-sm font-medium text-slate-600">IPL Trivia Game</p>
          </div>
        </div>

        <div className="mt-6 h-px w-full bg-slate-200" />

        <h2 className="mt-6 text-center text-3xl font-extrabold text-slate-800">
          Solo Mode
        </h2>

        <div className="mx-auto mt-8 max-w-xl">
          {savedName ? (
            <>
              <p className="mb-4 text-lg font-semibold text-slate-700">
                Found user: <span className="text-[#1657B8]">{savedName}</span>
              </p>
              <p className="mb-3 text-sm font-medium text-slate-600">
                Continue as this user or update your name
              </p>
            </>
          ) : (
            <p className="mb-3 text-sm font-medium text-slate-600">
              Enter your username to start playing
            </p>
          )}

          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Enter username"
            className="w-full rounded-xl border border-slate-300 px-4 py-3 text-base outline-none focus:border-[#1657B8]"
          />

          <button
            onClick={handleContinue}
            className="mt-5 w-full rounded-xl bg-[#1657B8] px-6 py-4 text-lg font-bold text-white transition hover:bg-[#124a9f]"
          >
            Continue
          </button>
        </div>
      </div>
    </main>
  );
}
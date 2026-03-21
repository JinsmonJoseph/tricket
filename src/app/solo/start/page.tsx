"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import AppShell from "@/components/app-shell";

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
    <AppShell>
      <section className="mx-auto flex h-full w-full max-w-[500px] flex-col justify-center">
        <h2 className="text-center text-2xl font-extrabold text-slate-800 sm:text-3xl">
          Solo Mode
        </h2>

        <div className="mt-5 rounded-2xl bg-slate-50 p-5">
          {savedName ? (
            <>
              <p className="mb-3 text-sm font-semibold text-slate-700 sm:text-base">
                Found user: <span className="text-[#1657B8]">{savedName}</span>
              </p>
              <p className="mb-4 text-sm font-medium text-slate-600">
                Continue as this user or update your name
              </p>
            </>
          ) : (
            <p className="mb-4 text-sm font-medium text-slate-600">
              Enter your username to start playing
            </p>
          )}

          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Enter username"
            className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm outline-none focus:border-[#1657B8] sm:text-base"
          />

          <button
            onClick={handleContinue}
            className="mt-5 w-full rounded-xl bg-[#1657B8] px-6 py-3 text-sm font-bold text-white transition hover:bg-[#124a9f] sm:text-base"
          >
            Continue
          </button>
        </div>
      </section>
    </AppShell>
  );
}
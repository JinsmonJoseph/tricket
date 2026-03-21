export function BrandHeader() {
    return (
      <div className="flex flex-col items-center justify-center pt-8">
        <div className="flex items-center gap-3">
          <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#0E4AA8] text-white shadow-md">
            <span className="text-2xl">💡</span>
          </div>
          <div>
            <h1 className="text-4xl font-extrabold tracking-tight text-[#0E4AA8]">
              Tricket
            </h1>
            <p className="text-sm font-medium text-slate-600">Guess the Player ( If you can )</p>
          </div>
        </div>
        <div className="mt-6 h-px w-full max-w-4xl bg-slate-200" />
      </div>
    );
  }
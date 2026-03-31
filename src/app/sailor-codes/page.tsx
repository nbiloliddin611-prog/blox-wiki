import codesData from "@/data/sailor-codes.json";

export default function SailorCodesPage() {
  return (
    <div className="flex flex-col gap-8 pb-12">
      <div className="flex flex-col gap-4 border-b border-zinc-200 dark:border-zinc-800 pb-6">
        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-zinc-900 dark:text-white">
          Sailor Piece <span className="text-green-500 dark:text-green-400">Codes</span>
        </h1>
        <p className="text-lg text-zinc-600 dark:text-zinc-400 max-w-2xl">
          Redeem these active Sailor Piece codes for free rewards to help your journey!
        </p>
        <div className="mt-2 text-sm font-medium text-green-600 dark:text-green-500">
          Last Updated: March 31, 2026 (10 PM Update)
        </div>
        <div className="mt-2 text-sm font-semibold text-yellow-600 dark:text-yellow-500 bg-yellow-50 dark:bg-yellow-900/20 py-2 px-3 rounded-md border border-yellow-200 dark:border-yellow-800 inline-block w-fit">
          Note: High-value codes usually require Level 10,000.
        </div>
      </div>

      <div>
        <h2 className="text-2xl font-bold text-zinc-900 dark:text-white mb-4">Active Codes</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {codesData.active.map((item) => (
            <div key={item.code} className="bg-white dark:bg-zinc-900 rounded-2xl border border-zinc-200 dark:border-zinc-800 overflow-hidden flex flex-col p-6 relative">
              <span className="absolute top-4 right-4 bg-gradient-to-r from-green-500 to-green-400 text-white text-[10px] font-bold px-2 py-1 rounded uppercase tracking-wider animate-pulse-green border border-green-300 dark:border-green-600 shadow-[0_0_10px_#22c55e]">
                NEW
              </span>
              <h3 className="text-xl font-bold text-zinc-900 dark:text-white mb-2 pr-16 text-wrap break-all">
                {item.code}
              </h3>
              <p className="text-zinc-600 dark:text-zinc-400">
                Reward: <span className="font-semibold text-zinc-900 dark:text-white">{item.reward}</span>
              </p>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-8">
        <h2 className="text-2xl font-bold text-zinc-500 dark:text-zinc-400 mb-4 flex items-center gap-2">
          Expired Codes <span className="text-sm font-normal px-2 py-0.5 bg-zinc-100 dark:bg-zinc-800 rounded-full">{codesData.expired.length}</span>
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 opacity-75 grayscale sepia-0">
          {codesData.expired.map((item) => (
            <div key={item.code} className="bg-zinc-50 dark:bg-zinc-900/50 rounded-2xl border border-zinc-200 dark:border-zinc-800 overflow-hidden flex flex-col p-6 relative">
              <span className="absolute top-4 right-4 bg-zinc-200 dark:bg-red-900/40 text-zinc-600 dark:text-red-400 text-[10px] font-bold px-2 py-1 rounded uppercase tracking-wider">
                EXPIRED
              </span>
              <h3 className="text-xl font-bold text-zinc-500 dark:text-zinc-500 mb-2 pr-16 text-wrap break-all line-through">
                {item.code}
              </h3>
              <p className="text-zinc-500 dark:text-zinc-500">
                Reward: <span className="font-semibold line-through">{item.reward}</span>
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

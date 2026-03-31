import codesData from "@/data/codes.json";

export default function CodesPage() {
  return (
    <div className="flex flex-col gap-8 pb-12">
      <div className="flex flex-col gap-4 border-b border-zinc-200 dark:border-zinc-800 pb-6">
        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-zinc-900 dark:text-white">
          Active <span className="text-blue-600 dark:text-amber-500">Codes</span>
        </h1>
        <p className="text-lg text-zinc-600 dark:text-zinc-400 max-w-2xl">
          Redeem these completely free codes for 2x EXP boosts, stat resets, and more!
        </p>
        <div className="mt-2 text-sm font-medium text-amber-600 dark:text-amber-500">
          Last Updated: March 30, 2026
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {codesData.map((item) => (
          <div key={item.code} className="bg-white dark:bg-zinc-900 rounded-2xl border border-zinc-200 dark:border-zinc-800 overflow-hidden shadow-sm flex flex-col p-6 relative">
            {item.isNew && (
              <span className="absolute top-4 right-4 bg-amber-500 text-white text-[10px] font-bold px-2 py-1 rounded uppercase tracking-wider">
                NEW
              </span>
            )}
            <h3 className="text-xl font-bold text-zinc-900 dark:text-white mb-2 selection:bg-amber-500/30 pr-12 text-wrap break-all">
              {item.code}
            </h3>
            <p className="text-zinc-600 dark:text-zinc-400">
              Reward: <span className="font-semibold text-zinc-900 dark:text-white">{item.reward}</span>
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

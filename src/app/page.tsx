import Link from "next/link";
import Image from "next/image";

export default function Home() {
  return (
    <div className="flex flex-col gap-16 pb-8">
      <section className="flex flex-col items-center text-center gap-6 py-16 px-4 rounded-[2rem] bg-gradient-to-br from-blue-500/10 via-zinc-50 to-purple-500/10 dark:from-blue-900/20 dark:via-zinc-900 dark:to-purple-900/20 border border-blue-100 dark:border-blue-900/50 relative overflow-hidden">
        <div className="absolute inset-0 bg-grid-zinc-900/[0.04] dark:bg-grid-zinc-100/[0.03] bg-[size:20px_20px]" />
        
        <div className="relative z-10 flex flex-col items-center gap-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 text-sm font-medium">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
            </span>
            Database Updated
          </div>
          
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-zinc-900 dark:text-white max-w-3xl">
            The Ultimate <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600 dark:from-blue-400 dark:to-purple-400">Blox Fruits</span> Guide
          </h1>
          
          <p className="text-lg md:text-xl text-zinc-600 dark:text-zinc-300 max-w-2xl leading-relaxed">
            Discover everything you need to know about fruits, swords, and fighting styles. Fast, clean, and always up to date.
          </p>
          
          <div className="flex flex-wrap justify-center gap-4 mt-4">
            <Link href="/fruits" className="px-8 py-3.5 rounded-full bg-blue-600 text-white font-medium hover:bg-blue-700 hover:scale-105 transition-all shadow-lg shadow-blue-500/25">
              Browse Fruits
            </Link>
            <Link href="/swords" className="px-8 py-3.5 rounded-full bg-white dark:bg-zinc-800 text-zinc-900 dark:text-white font-medium hover:bg-zinc-50 dark:hover:bg-zinc-700 hover:scale-105 transition-all border border-zinc-200 dark:border-zinc-700 shadow-sm">
              Explore Swords
            </Link>
          </div>
        </div>
      </section>

      <section>
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl md:text-3xl font-bold tracking-tight">Trending Databases</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Link href="/fruits" className="group rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/50 p-6 hover:border-blue-500 dark:hover:border-blue-500 transition-all hover:shadow-xl hover:shadow-blue-500/10 relative overflow-hidden">
            <div className="absolute top-0 right-0 p-6 opacity-10 group-hover:opacity-20 transition-opacity text-8xl -mr-8 -mt-8 pointer-events-none">🍎</div>
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-blue-100 to-blue-50 text-blue-600 dark:from-blue-900/40 dark:to-blue-900/10 dark:text-blue-400 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform text-2xl shadow-inner border border-blue-200/50 dark:border-blue-800/50">
              🍎
            </div>
            <h3 className="text-xl font-bold mb-3 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">Blox Fruits</h3>
            <p className="text-zinc-600 dark:text-zinc-400 text-sm leading-relaxed">Every fruit from Common to Mythical with stats, movesets, and trading values.</p>
          </Link>
          
          <Link href="/swords" className="group rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/50 p-6 hover:border-purple-500 dark:hover:border-purple-500 transition-all hover:shadow-xl hover:shadow-purple-500/10 relative overflow-hidden">
            <div className="absolute top-0 right-0 p-6 opacity-10 group-hover:opacity-20 transition-opacity text-8xl -mr-8 -mt-8 pointer-events-none">⚔️</div>
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-purple-100 to-purple-50 text-purple-600 dark:from-purple-900/40 dark:to-purple-900/10 dark:text-purple-400 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform text-2xl shadow-inner border border-purple-200/50 dark:border-purple-800/50">
              ⚔️
            </div>
            <h3 className="text-xl font-bold mb-3 group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors">Swords</h3>
            <p className="text-zinc-600 dark:text-zinc-400 text-sm leading-relaxed">Locate legendary swords, learn their requirements, and master their skills.</p>
          </Link>
          
          <Link href="/fighting-styles" className="group rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/50 p-6 hover:border-orange-500 dark:hover:border-orange-500 transition-all hover:shadow-xl hover:shadow-orange-500/10 relative overflow-hidden">
             <div className="absolute top-0 right-0 p-6 opacity-10 group-hover:opacity-20 transition-opacity text-8xl -mr-8 -mt-8 pointer-events-none">🥋</div>
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-orange-100 to-orange-50 text-orange-600 dark:from-orange-900/40 dark:to-orange-900/10 dark:text-orange-400 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform text-2xl shadow-inner border border-orange-200/50 dark:border-orange-800/50">
              🥋
            </div>
            <h3 className="text-xl font-bold mb-3 group-hover:text-orange-600 dark:group-hover:text-orange-400 transition-colors">Fighting Styles</h3>
            <p className="text-zinc-600 dark:text-zinc-400 text-sm leading-relaxed">Discover the strongest martial arts in the game and how to unlock them.</p>
          </Link>
        </div>
      </section>
    </div>
  );
}

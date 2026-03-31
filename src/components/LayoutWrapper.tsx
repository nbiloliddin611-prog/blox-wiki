"use client";

import Link from "next/link";
import SearchBar from "./SearchBar";
import AdSlot from "./AdSlot";

export default function LayoutWrapper({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100 selection:bg-blue-500/30 font-sans">
      {/* Top Banner Ad */}
      <div className="w-full bg-zinc-100 dark:bg-zinc-900 border-b border-zinc-200 dark:border-zinc-800 py-3 px-4 flex justify-center">
        <AdSlot className="w-full max-w-4xl h-24" text="Top Banner Ad (728x90)" />
      </div>

      {/* Header / Navbar */}
      <header className="sticky top-0 z-50 w-full border-b border-zinc-200 dark:border-zinc-800 bg-white/80 dark:bg-zinc-900/80 backdrop-blur-md">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between gap-4">
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center shadow-lg shadow-blue-500/20 group-hover:scale-105 transition-transform">
              <span className="text-white font-bold text-lg leading-none">B</span>
            </div>
            <span className="font-bold text-xl hidden sm:block tracking-tight">Blox Guide</span>
          </Link>
          
          <div className="flex-1 max-w-xl flex justify-center">
            <SearchBar />
          </div>

          <nav className="flex items-center gap-4 hidden md:flex">
            <Link href="/fruits" className="text-sm font-medium text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white transition-colors">Fruits</Link>
            <Link href="/codes" className="text-sm font-medium text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white transition-colors">Codes</Link>
            <Link href="/swords" className="text-sm font-medium text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white transition-colors">Swords</Link>
            <Link href="/fighting-styles" className="text-sm font-medium text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white transition-colors">Styles</Link>
            <div className="w-px h-4 bg-zinc-300 dark:bg-zinc-700 mx-2"></div>
            <Link href="/sailor-codes" className="text-sm font-bold text-green-600 hover:text-green-700 dark:text-green-500 dark:hover:text-green-400 transition-colors flex items-center gap-1">
              ⚓ Sailor Piece
            </Link>
          </nav>
        </div>
      </header>

      {/* Main Content Area */}
      <div className="container mx-auto px-4 py-8 flex flex-col lg:flex-row gap-8">
        {/* Main Content */}
        <main className="flex-1 min-w-0">
          {children}
        </main>

        {/* Sidebar */}
        <aside className="w-full lg:w-80 flex-shrink-0 flex flex-col gap-6">
          <div className="sticky top-24 flex flex-col gap-6">
            <AdSlot className="w-full h-[600px]" text="Sidebar Ad (300x600)" />
            <div className="bg-white dark:bg-zinc-900 rounded-xl p-6 border border-zinc-200 dark:border-zinc-800 shadow-sm">
              <h3 className="font-semibold text-lg mb-4 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                Live Stock
              </h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-zinc-600 dark:text-zinc-400">Leopard Fruit</span>
                  <span className="font-medium text-green-500">In Stock</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-zinc-600 dark:text-zinc-400">Dragon Fruit</span>
                  <span className="font-medium text-red-500">Out of Stock</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-zinc-600 dark:text-zinc-400">Kitsune Fruit</span>
                  <span className="font-medium text-green-500">In Stock</span>
                </div>
              </div>
            </div>
            <AdSlot className="w-full h-[250px]" text="Sidebar Ad (300x250)" />
          </div>
        </aside>
      </div>

      {/* Footer */}
      <footer className="border-t border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 py-8">
        <div className="container mx-auto px-4 text-center text-sm text-zinc-500 dark:text-zinc-400">
          <p className="mb-2 font-medium text-amber-500">🚧 Work in Progress</p>
          <p>© {new Date().getFullYear()} Blox Guide. All rights reserved.</p>
          <p className="mt-2 text-xs">Not affiliated with Roblox or Blox Fruits.</p>
        </div>
      </footer>
    </div>
  );
}

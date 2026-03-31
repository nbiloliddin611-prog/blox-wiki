export default function AdSlot({ className = "", text = "Ad Slot" }: { className?: string, text?: string }) {
  return (
    <div className={`relative flex items-center justify-center overflow-hidden bg-zinc-100 dark:bg-zinc-800 border border-dashed border-zinc-300 dark:border-zinc-700 rounded-lg ${className}`}>
      <span className="text-sm font-medium text-zinc-400 dark:text-zinc-500 uppercase tracking-widest user-select-none">
        {text}
      </span>
      {/* Decorative gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-zinc-200/20 dark:via-zinc-700/10 to-transparent pointer-events-none" />
    </div>
  );
}

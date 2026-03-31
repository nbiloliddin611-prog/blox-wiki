export default function ItemCard({
  name,
  type,
  rarity,
  price,
  icon,
  imageUrl,
  value,
  demand,
  trend,
}: {
  name: string;
  type: string;
  rarity: "Common" | "Uncommon" | "Rare" | "Legendary" | "Mythical";
  price: string;
  icon?: string;
  imageUrl?: string;
  value?: string;
  demand?: string;
  trend?: string;
}) {
  const rarityColors = {
    Common: "text-zinc-500 bg-zinc-100 dark:bg-zinc-800",
    Uncommon: "text-green-600 bg-green-100 dark:text-green-400 dark:bg-green-900/40",
    Rare: "text-blue-600 bg-blue-100 dark:text-blue-400 dark:bg-blue-900/40",
    Legendary: "text-purple-600 bg-purple-100 dark:text-purple-400 dark:bg-purple-900/40",
    Mythical: "text-red-500 bg-red-100 dark:text-red-400 dark:bg-red-900/40",
  };

  const rarityBorders = {
    Common: "group-hover:border-zinc-400 dark:group-hover:border-zinc-500",
    Uncommon: "group-hover:border-green-400 dark:group-hover:border-green-500",
    Rare: "group-hover:border-blue-400 dark:group-hover:border-blue-500",
    Legendary: "group-hover:border-purple-400 dark:group-hover:border-purple-500",
    Mythical: "group-hover:border-red-400 dark:group-hover:border-red-500",
  };

  return (
    <div className={`group relative flex flex-col rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/50 hover:shadow-xl transition-all cursor-pointer overflow-hidden p-4 ${rarityBorders[rarity]}`}>
      {/* Glow Effect */}
      <div className="absolute inset-0 bg-gradient-to-t from-transparent to-white/10 dark:to-white/5 opacity-0 group-hover:opacity-100 transition-opacity" />
      
      <div className="aspect-square w-full rounded-xl bg-zinc-50 dark:bg-zinc-950/50 flex items-center justify-center text-6xl mb-4 group-hover:scale-105 transition-transform duration-300 shadow-inner p-4">
        {imageUrl ? (
          <img src={imageUrl} alt={name} className="w-full h-full object-contain drop-shadow-md" loading="lazy" />
        ) : (
          <span className="drop-shadow-sm">{icon}</span>
        )}
      </div>
      
      <div className="flex flex-col gap-2 relative z-10">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-bold text-lg truncate text-zinc-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-amber-400 transition-colors">
            {name}
          </h3>
          <span className={`text-xs px-2 py-1 rounded-md font-bold tracking-tight ${rarityColors[rarity]}`}>
            {rarity}
          </span>
        </div>
        <div className="text-sm font-medium text-zinc-500 dark:text-zinc-400 uppercase tracking-wide">
          {type}
        </div>
        <div className="flex flex-col mt-2 pt-3 border-t border-zinc-100 dark:border-zinc-800/80 text-sm font-semibold">
          <div className="flex items-center justify-between gap-2">
            <span className="text-zinc-500 dark:text-zinc-400 font-normal">Game Price:</span>
            <span className="text-green-600 dark:text-green-500">${price}</span>
          </div>
          
          {value && (
            <div className="flex items-center justify-between gap-2 mt-2 pt-2 border-t border-zinc-50 dark:border-zinc-800/50">
              <span className="text-zinc-500 dark:text-zinc-400 font-normal">Trading Value:</span>
              <span className="text-blue-600 dark:text-amber-400 font-bold">{value}</span>
            </div>
          )}
          
          {trend && (
            <div className="flex items-center justify-between gap-2 mt-2 pt-2 border-t border-zinc-50 dark:border-zinc-800/50">
              <span className="text-zinc-500 dark:text-zinc-400 font-normal">Trend:</span>
              <span className={`text-xs font-bold px-2 py-0.5 rounded-md ${
                trend === 'Overpaid' || trend === 'Rising' ? 'bg-green-100 text-green-700 dark:bg-green-900/40 dark:text-green-400' :
                trend === 'Stable' ? 'bg-zinc-100 text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300' :
                'bg-red-100 text-red-700 dark:bg-red-900/40 dark:text-red-400'
              }`}>
                {trend}
              </span>
            </div>
          )}

          {demand && (
            <div className="flex items-center justify-between gap-2 mt-2 pt-2 border-t border-zinc-50 dark:border-zinc-800/50">
              <span className="text-zinc-500 dark:text-zinc-400 font-normal">Demand:</span>
              <span className="text-zinc-800 dark:text-zinc-200 font-medium px-2 py-0.5 rounded-md bg-zinc-100 dark:bg-zinc-800/80 text-xs">
                {demand}
              </span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

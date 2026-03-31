import ItemCard from "@/components/ItemCard";

export default function FightingStylesDatabase() {
  const styles: Parameters<typeof ItemCard>[0][] = [
    { name: "Godhuman", type: "Fighting Style", rarity: "Mythical", price: "5,000,000 + Mats", icon: "👼" },
    { name: "Sanguine Art", type: "Fighting Style", rarity: "Mythical", price: "5,000,000 + Mats", icon: "🦇" },
    { name: "Superhuman", type: "Fighting Style", rarity: "Legendary", price: "3,000,000", icon: "💪" },
    { name: "Death Step", type: "Fighting Style", rarity: "Legendary", price: "2,500,000", icon: "🦵" },
    { name: "Sharkman Karate", type: "Fighting Style", rarity: "Legendary", price: "2,500,000", icon: "🦈" },
    { name: "Electric Claw", type: "Fighting Style", rarity: "Legendary", price: "3,000,000", icon: "⚡" },
    { name: "Dragon Talon", type: "Fighting Style", rarity: "Legendary", price: "3,000,000", icon: "🐉" },
    { name: "Dark Step", type: "Fighting Style", rarity: "Rare", price: "150,000", icon: "👞" },
    { name: "Combat", type: "Fighting Style", rarity: "Common", price: "Free", icon: "👊" },
  ];

  return (
    <div className="flex flex-col gap-8 pb-12">
      <div className="flex flex-col gap-4 border-b border-zinc-200 dark:border-zinc-800 pb-6">
        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-zinc-900 dark:text-white">
          Fighting Styles <span className="text-orange-600 dark:text-orange-500">Database</span>
        </h1>
        <p className="text-lg text-zinc-600 dark:text-zinc-400 max-w-2xl">
          Find martial arts trainers across all seas and master every fighting style in the game.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
        {styles.map((style) => (
          <ItemCard key={style.name} {...style} />
        ))}
      </div>
    </div>
  );
}

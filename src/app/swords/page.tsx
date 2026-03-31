import ItemCard from "@/components/ItemCard";
import swordsData from "@/data/swords.json";

export default function SwordsDatabase() {
  return (
    <div className="flex flex-col gap-8 pb-12">
      <div className="flex flex-col gap-4 border-b border-zinc-200 dark:border-zinc-800 pb-6">
        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-zinc-900 dark:text-white">
          Swords <span className="text-purple-600 dark:text-purple-500">Database</span>
        </h1>
        <p className="text-lg text-zinc-600 dark:text-zinc-400 max-w-2xl">
          Discover all swords, their requirements, and how to unlock the hidden abilities.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
        {swordsData.map((sword) => (
          <ItemCard key={sword.name} {...(sword as Parameters<typeof ItemCard>[0])} />
        ))}
      </div>
    </div>
  );
}

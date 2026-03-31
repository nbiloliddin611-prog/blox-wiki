import ItemCard from "@/components/ItemCard";
import fruitsData from "@/data/fruits.json";

export default function FruitsDatabase() {
  return (
    <div className="flex flex-col gap-8 pb-12">
      <div className="flex flex-col gap-4 border-b border-zinc-200 dark:border-zinc-800 pb-6">
        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-zinc-900 dark:text-white">
          Top 5 Trading <span className="text-blue-600 dark:text-amber-500">Fruits</span>
        </h1>
        <p className="text-lg text-zinc-600 dark:text-zinc-400 max-w-2xl">
          The most valuable and highly demanded fruits in the current trading economy. Values are updated in real-time.
        </p>
        <div className="mt-2 text-sm font-medium text-amber-600 dark:text-amber-500">
          Last Updated: March 30, 2026
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
        {fruitsData.map((fruit) => (
          <ItemCard key={fruit.name} {...(fruit as Parameters<typeof ItemCard>[0])} />
        ))}
      </div>

    </div>
  );
}

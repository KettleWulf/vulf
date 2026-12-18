import { useGameStore } from "../game/store/gameStore";

const Inventory = () => {
  const inventory = useGameStore((state) => state.inventory);

  return (
    <div className="absolute top-16 right-4 z-10 w-64 rounded border border-stone-600 bg-stone-900 p-4 text-white shadow-xl">
      {inventory.length === 0 ? (
        <p className="text-sm text-stone-400">Your bag is empty.</p>
      ) : (
        <ul className="space-y-2">
          {inventory.map((item, index) => (
            <li key={`${item}-${index}`} className="text-sm">
              {item}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default Inventory;

export default function FoodCard({ item }) {
  return (
    <div className="border rounded-lg overflow-hidden shadow-sm hover:shadow transition">
      <img src={item.image} alt={item.name} className="w-full h-40 object-cover" />
      <div className="p-3">
        <h3 className="font-semibold">{item.name}</h3>
        <p className="text-sm text-gray-600">{item.category}</p>
        <div className="mt-2 flex items-center justify-between">
          <span className="font-bold">${item.price.toFixed(2)}</span>
          <button className="rounded bg-black text-white px-3 py-1 hover:bg-gray-800">Add</button>
        </div>
      </div>
    </div>
  );
}
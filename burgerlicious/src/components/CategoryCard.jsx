export default function CategoryCard({ category }) {
  return (
    <div className="border rounded p-3 hover:bg-gray-50 transition flex items-center gap-2">
      <span className="text-xl">{category.icon}</span>
      <span className="font-medium">{category.name}</span>
    </div>
  );
}
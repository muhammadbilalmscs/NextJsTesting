import Link from "next/link";
import { getItemById } from "@/lib/data";

export default function ItemDetailPage({ params }) {
  const item = getItemById(params.id);

  if (!item) {
    return (
      <main className="min-h-screen flex items-center justify-center">
        <p className="text-gray-600">Item not found.</p>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-gray-50 px-4 py-10">
      <div className="max-w-md mx-auto bg-white rounded-xl shadow p-6">
        <Link href="/items" className="text-sm text-blue-600 hover:underline">
          ← Back to Inventory
        </Link>

        <h1 className="text-2xl font-bold text-gray-800 mt-4">{item.name}</h1>

        <dl className="mt-4 space-y-3 text-sm">
          <div className="flex justify-between border-b pb-2">
            <dt className="text-gray-500">Category</dt>
            <dd className="text-gray-800 font-medium">{item.category}</dd>
          </div>
          <div className="flex justify-between border-b pb-2">
            <dt className="text-gray-500">Price</dt>
            <dd className="text-gray-800 font-medium">${item.price}</dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-gray-500">Stock</dt>
            <dd className="text-gray-800 font-medium">{item.stock} units</dd>
          </div>
        </dl>
      </div>
    </main>
  );
}
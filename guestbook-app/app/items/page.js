import Link from "next/link";
const items = [
  { id: 1, name: "Laptop", category: "Electronics", price: 999, stock: 12 },
  { id: 2, name: "Coffee Mug", category: "Kitchen", price: 15, stock: 150 },
  { id: 3, name: "Desk Chair", category: "Furniture", price: 220, stock: 8 },
  { id: 4, name: "Notebook", category: "Stationery", price: 5, stock: 300 },
  { id: 5, name: "Headphones", category: "Electronics", price: 150, stock: 40 },
];

export default function ItemsPage() {
  return (
    <main className="min-h-screen bg-gray-50 px-4 py-10">
      <div className="max-w-5xl mx-auto">
        <h1 className="text-2xl font-bold text-gray-800 mb-6">Inventory</h1>

        <div className="overflow-x-auto rounded-xl shadow bg-white">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-100 text-gray-600 text-sm uppercase">
                <th className="px-4 py-3">Name</th>
                <th className="px-4 py-3">Category</th>
                <th className="px-4 py-3">Price</th>
                <th className="px-4 py-3">Stock</th>
                <th className="px-4 py-3"></th>
              </tr>
            </thead>
            <tbody>
              {items.map((item) => (
                <tr
                  key={item.id}
                  className="border-b last:border-none hover:bg-gray-50 transition"
                >
                  <td className="px-4 py-3 font-medium text-gray-800">
                    {item.name}
                  </td>
                  <td className="px-4 py-3 text-gray-600">{item.category}</td>
                  <td className="px-4 py-3 text-gray-600">${item.price}</td>
                  <td className="px-4 py-3 text-gray-600">{item.stock}</td>
                  <td className="px-4 py-3 text-right">
                    <Link
                      href={`/items/${item.id}`}
                      className="text-blue-600 hover:text-blue-800 font-medium text-sm"
                    >
                      View →
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </main>
  );
}
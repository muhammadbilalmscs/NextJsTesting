export const items = [
  { id: 1, name: "Laptop", category: "Electronics", price: 999, stock: 12 },
  { id: 2, name: "Coffee Mug", category: "Kitchen", price: 15, stock: 150 },
  { id: 3, name: "Desk Chair", category: "Furniture", price: 220, stock: 8 },
  { id: 4, name: "Notebook", category: "Stationery", price: 5, stock: 300 },
  { id: 5, name: "Headphones", category: "Electronics", price: 150, stock: 40 },
];

export function getItemById(id) {
  return items.find((item) => item.id === Number(id));
}
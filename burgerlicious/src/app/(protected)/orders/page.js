import { mockOrderHistory, mockActiveOrder } from "@/lib/data";

export default function OrdersPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Your Orders</h1>

      <section>
        <h2 className="text-lg font-semibold mb-2">Active Order</h2>
        <div className="border rounded p-4">
          <p className="font-medium">Order #{mockActiveOrder.id}</p>
          <p>Items: {mockActiveOrder.items.join(", ")}</p>
          <p>Status: <span className="font-medium">{mockActiveOrder.status}</span></p>
          <p>ETA: {mockActiveOrder.eta}</p>
        </div>
      </section>

      <section>
        <h2 className="text-lg font-semibold mb-2">Order History</h2>
        <div className="grid gap-3">
          {mockOrderHistory.map((o) => (
            <div key={o.id} className="border rounded p-4 flex items-center justify-between">
              <div>
                <p className="font-medium">Order #{o.id}</p>
                <p>Items: {o.items.join(", ")}</p>
                <p>Status: <span className="font-medium">{o.status}</span></p>
                <p>Date: {o.date}</p>
              </div>
              <button
                className="rounded bg-black text-white px-3 py-1.5 hover:bg-gray-800"
                onClick={() => alert(`Re-order triggered for ${o.id}`)}
              >
                Re-order
              </button>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
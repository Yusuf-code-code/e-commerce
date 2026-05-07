import { useEffect, useState } from "react";

export default function Order() {
  const [orders, setOrders] = useState(
    JSON.parse(localStorage.getItem("orders") || "[]"),
  );

  // 🚚 STATUS UPDATE
  useEffect(() => {
    const interval = setInterval(() => {
      const currentOrders = JSON.parse(localStorage.getItem("orders") || "[]");

      const updated = currentOrders.map((order) => {
        let newStatus = order.status;

        if (order.status === "Placed") newStatus = "Processing";
        else if (order.status === "Processing") newStatus = "Shipped";
        else if (order.status === "Shipped") newStatus = "Delivered";

        return { ...order, status: newStatus };
      });

      setOrders(updated);
      localStorage.setItem("orders", JSON.stringify(updated));
    }, 60 * 1000); // every 1 min

    return () => clearInterval(interval);
  }, []);

  // 🗑️ REMOVE DELIVERED ORDERS
  useEffect(() => {
    const interval = setInterval(
      () => {
        const currentOrders = JSON.parse(
          localStorage.getItem("orders") || "[]",
        );

        const filtered = currentOrders.filter(
          (order) => order.status !== "Delivered",
        );

        setOrders(filtered);
        localStorage.setItem("orders", JSON.stringify(filtered));
      },
      2 * 60 * 1000,
    ); // check every 2 min

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="pt-28 px-6 max-w-6xl mx-auto">
      <h1 className="text-4xl font-bold mb-8">My Orders</h1>

      {orders.length === 0 ? (
        <div className="bg-white p-10 rounded-2xl shadow-lg text-center">
          <p className="text-gray-500 text-xl">No active orders 📦</p>
        </div>
      ) : (
        <div className="flex flex-col gap-6">
          {orders.map((order) => (
            <div key={order.id} className="bg-white p-6 rounded-2xl shadow-lg">
              {/* HEADER */}
              <div className="flex justify-between items-center mb-4">
                <h2 className="font-semibold">Order #{order.id}</h2>

                <span className="px-3 py-1 bg-blue-100 text-blue-600 rounded-full text-sm">
                  {order.status}
                </span>
              </div>

              {/* ITEMS */}
              <div className="flex flex-col gap-3">
                {order.items.map((item) => (
                  <div
                    key={item.id}
                    className="flex justify-between border-b pb-2"
                  >
                    <span className="line-clamp-1">{item.title}</span>

                    <span>
                      {item.quantity} × ${item.price}
                    </span>
                  </div>
                ))}
              </div>

              {/* FOOTER */}
              <div className="flex justify-between mt-4">
                <p className="text-sm text-gray-500">
                  Payment: {order.payment}
                </p>

                <p className="font-bold text-green-600 text-lg">
                  ${order.total}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

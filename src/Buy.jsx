import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Buy() {
  const navigate = useNavigate();

  const [cartItems, setCartItems] = useState(
    JSON.parse(localStorage.getItem("cart") || "[]"),
  );

  const [paymentMethod, setPaymentMethod] = useState("Cash on Delivery");

  const totalPrice = cartItems
    .reduce((acc, item) => acc + item.price * item.quantity, 0)
    .toFixed(2);

  const handleOrder = () => {
    const existingOrders = JSON.parse(localStorage.getItem("orders") || "[]");

    const newOrder = {
      id: Date.now(),
      items: cartItems,
      total: totalPrice,
      payment: paymentMethod,
      status: "Placed",
      createdAt: Date.now(),
    };

    localStorage.setItem(
      "orders",
      JSON.stringify([...existingOrders, newOrder]),
    );

    localStorage.removeItem("cart");
    setCartItems([]);

    navigate("/orders");
  };

  return (
    <div className="pt-28 px-6 pb-10 max-w-6xl mx-auto">
      <h1 className="text-4xl font-bold mb-10">Checkout</h1>

      {cartItems.length === 0 ? (
        <div className="bg-white rounded-3xl shadow-lg p-10 text-center">
          <p className="text-2xl text-gray-500">No items to checkout 🛒</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* LEFT SIDE */}
          <div className="lg:col-span-2 flex flex-col gap-6">
            {/* Shipping */}
            <div className="bg-white rounded-3xl shadow-lg p-6">
              <h2 className="text-2xl font-semibold mb-5">Shipping Details</h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <input
                  type="text"
                  placeholder="Full Name"
                  className="border p-3 rounded-xl outline-none focus:ring-2 focus:ring-blue-400"
                />

                <input
                  type="text"
                  placeholder="Phone Number"
                  className="border p-3 rounded-xl outline-none focus:ring-2 focus:ring-blue-400"
                />

                <input
                  type="text"
                  placeholder="City"
                  className="border p-3 rounded-xl outline-none focus:ring-2 focus:ring-blue-400"
                />

                <input
                  type="text"
                  placeholder="Postal Code"
                  className="border p-3 rounded-xl outline-none focus:ring-2 focus:ring-blue-400"
                />

                <textarea
                  placeholder="Address"
                  className="border p-3 rounded-xl outline-none focus:ring-2 focus:ring-blue-400 sm:col-span-2 h-28 resize-none"
                />
              </div>
            </div>

            {/* Payment */}
            <div className="bg-white rounded-3xl shadow-lg p-6">
              <h2 className="text-2xl font-semibold mb-5">Payment Method</h2>

              <div className="flex flex-col gap-4">
                <label className="border rounded-2xl p-4 flex items-center gap-3 cursor-pointer hover:border-blue-500 transition">
                  <input
                    type="radio"
                    value="Cash on Delivery"
                    checked={paymentMethod === "Cash on Delivery"}
                    onChange={(e) => setPaymentMethod(e.target.value)}
                  />

                  <span className="font-medium">Cash on Delivery</span>
                </label>

                <label className="border rounded-2xl p-4 flex items-center gap-3 cursor-pointer hover:border-blue-500 transition">
                  <input
                    type="radio"
                    value="Card Payment"
                    checked={paymentMethod === "Card Payment"}
                    onChange={(e) => setPaymentMethod(e.target.value)}
                  />

                  <span className="font-medium">Card Payment</span>
                </label>
              </div>
            </div>
          </div>

          {/* RIGHT SIDE */}
          <div className="bg-white rounded-3xl shadow-lg p-6 h-fit sticky top-30">
            <h2 className="text-2xl font-semibold mb-6">Order Summary</h2>

            <div className="flex flex-col gap-5">
              {cartItems.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center gap-4 border-b pb-4"
                >
                  <img
                    src={item.images[0]}
                    alt={item.title}
                    className="w-16 h-16 object-contain bg-gray-100 rounded-xl p-2"
                  />

                  <div className="flex-1">
                    <h3 className="font-medium line-clamp-1">{item.title}</h3>

                    <p className="text-sm text-gray-500">
                      Qty: {item.quantity}
                    </p>
                  </div>

                  <p className="font-semibold">
                    ${(item.price * item.quantity).toFixed(2)}
                  </p>
                </div>
              ))}
            </div>

            {/* Total */}
            <div className="flex justify-between items-center mt-8">
              <h2 className="text-xl font-semibold">Total</h2>

              <p className="text-3xl font-bold text-green-600">${totalPrice}</p>
            </div>

            {/* Confirm Button */}
            <button
              onClick={handleOrder}
              className="w-full mt-8 bg-blue-500 text-white py-4 rounded-2xl text-lg font-semibold hover:bg-blue-600 transition duration-300"
            >
              Confirm Order
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

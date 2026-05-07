import { useState } from "react";
import { Link } from "react-router-dom";
import { Products } from "./utlis/data";

export default function Home() {
  const [data, setdata] = useState(Products);
  const [cartItems, setCartItems] = useState(
    JSON.parse(localStorage.getItem("cart") || "[]"),
  );
  const [addedItems, setAddedItems] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const handleCall = async () => {
    setLoading(true);
    setError(null);

    try {
      const response = await fetch(
        "https://dummyjson.com/products/category/mobile-accessories",
      );
      if (!response.ok) {
        throw new Error(`${response.status}`);
      }
      const fdata = await response.json();
      setdata(fdata.products);
    } catch (err) {
      setError(err.message);
      console.error("fetch error:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 p-7 pt-25">
        <button onClick={handleCall} className={data && "hidden"}>
          Click
        </button>
        {loading && <p>Loading</p>}
        {error && <p>Error</p>}

        {data &&
          data.map((item) => (
            <Link to={`/productdetails/${item.id}`} key={item.id}>
              <div
                key={item.id}
                className=" p-5 rounded-2xl shadow-lg hover:shadow-2xl transition   duration-300  w-full flex flex-col"
              >
                <h2 className="text-lg font-semibold line-clamp-2">
                  {item.title}
                </h2>
                <img
                  src={item.images[0]}
                  alt={item.title}
                  className="h-48 w-full  object-contain mt-3"
                />
                <p className="text-2xl font-bold text-green-600 mt-3">
                  ${item.price}
                </p>
                <div className="flex gap-3 mt-4">
                  <button className="flex-1 bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition duration-300">
                    Buy
                  </button>
                  <button
                    className="flex-1 border border-blue-500 text-blue-500 px-4 py-2 rounded-lg hover:bg-blue50 transition duration-300  "
                    onClick={(e) => {
                      e.preventDefault();

                      const exists = cartItems.find((i) => i.id === item.id);

                      let updated;

                      if (exists) {
                        updated = cartItems.map((i) =>
                          i.id === item.id
                            ? { ...i, quantity: (i.quantity || 1) + 1 }
                            : i,
                        );
                      } else {
                        updated = [...cartItems, { ...item, quantity: 1 }];
                      }

                      localStorage.setItem("cart", JSON.stringify(updated));
                      setCartItems(updated);
                    }}
                  >
                    {(() => {
                      const found = cartItems.find((i) => i.id === item.id);
                      return found
                        ? `Added (${found.quantity})`
                        : "Add to cart";
                    })()}
                  </button>
                </div>
              </div>
            </Link>
          ))}
      </div>
    </>
  );
}

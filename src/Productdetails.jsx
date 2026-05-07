import { data, Link, useNavigate, useParams } from "react-router-dom";
import { Products } from "./utlis/data.js";
import { useState } from "react";

export default function Productdetails() {
  const params = useParams("./utlis/data");
  const navigate = useNavigate();

  console.log("params", params);
  let clickedProduct = Products.filter((item) => item.id == params.id);
  console.log("clickedProduct", clickedProduct);
  const [cartItems, setCartItems] = useState(
    JSON.parse(localStorage.getItem("cart") || "[]"),
  );
  return (
    <div className="  flex justify-center items-start px- pt-44 pb-8  ">
      {clickedProduct &&
        clickedProduct.map((item) => (
          <div
            key={item.id}
            className="p-5 sm:p-8 rounded-2xl shadow-lg hover:shadow-2xl transition duration-300 w-full max-w-6xl grid grid-cols-1 md:grid-cols-2 gap-8 "
          >
            <h2 className="text-4xl font-semibold text-center mb-6 md:hidden">
              {item.title}
            </h2>
            <div className="flex p-5 flex-col gap-6 justify-start items-center md:items-start order-2 md:order-1">
              <h2 className="text-2xl sm:text-3xl font-semibold  text-center hidden md:block  ">
                {item.title}
              </h2>
              <p className="text-sm text-justify">{item.description}</p>
              <div className="flex flex-col sm:flex-row gap-3 p-5 ">
                <button
                  className=" border  bg-white text-black px-6 py-3 rounded-lg hover:bg-blue-700 hover:text-white transition duration-300 w-full sm:w-50"
                  onClick={() => {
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
                    navigate("/buy");
                  }}
                >
                  Buy
                </button>
                <button
                  onClick={() => {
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
                  className="border border-blue-600 text-blue-600 px-6 py-3 rounded-lg hover:bg-blue-50 transition duration-300 w-full sm:w-50"
                >
                  {(() => {
                    const found = cartItems.find((i) => i.id === item.id);
                    return found ? `Added (${found.quantity})` : "Add to cart";
                  })()}
                </button>
              </div>
            </div>

            <div className="flex flex-col items-center order-1 md:order-2">
              <img
                src={item.images[0]}
                className="w-full max-w-sm h-56 sm:h- object-contain  "
              />
              <p className="text-2xl sm:text-3xl font-bold text-green-600">
                ${item.price}
              </p>
              <div className="flex gap-2"></div>
            </div>
          </div>
        ))}
    </div>
  );
}

import { StrictMode, Suspense } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import Home from "./Home.jsx";
import Productdetails from "./Productdetails.jsx";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Cart from "./Cart.jsx";

import Buy from "./Buy.jsx";
import Order from "./Order.jsx";

// createRoot(document.getElementById('root')).render(
//   <StrictMode>
//     <App />
//   </StrictMode>,
// )

let myApproute = createBrowserRouter([
  {
    path: "/",
    element: (
      <Suspense fallback={<h1>Loading</h1>}>
        <App />
      </Suspense>
    ),
    errorElement: <Error />,
    children: [
      {
        path: "/",
        element: (
          <Suspense fallback={<h1>Loading</h1>}>
            <Home />
          </Suspense>
        ),
      },
      {
        path: "/productdetails/:id",
        element: (
          <Suspense fallback={<h1>Loading</h1>}>
            <Productdetails />
          </Suspense>
        ),
      },
      {
        path: "/cart",
        element: (
          <Suspense fallback={<h1>Loading</h1>}>
            <Cart />
          </Suspense>
        ),
      },
      {
        path: "/buy",
        element: (
          <Suspense fallback={<h1>Loading</h1>}>
            <Buy />
          </Suspense>
        ),
      },
      {
        path: "/orders",
        element: (
          <Suspense fallback={<h1>Loading</h1>}>
            <Order />
          </Suspense>
        ),
      },
    ],
  },
]);
createRoot(document.getElementById("root")).render(
  <RouterProvider router={myApproute}></RouterProvider>,
);

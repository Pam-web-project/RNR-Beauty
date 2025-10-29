// import { createBrowserRouter } from "react-router-dom";
// import About from "../Pages/About";
// import Cart from "../Pages/Cart";
// import Home from "../Pages/Home";
// import Product from "../Pages/Product";
// import App from "../App";
// import ProductDetail from "../Pages/ProductDetails";

// const route = createBrowserRouter([
//   {
//     path: "/",
//     element: <App />,
//   },
//   {
//     path: "",
//     element: <Home />,
//   },
//   {
//     path: "/products",
//     element: <Product />,
//   },
//   {
//     path: "/cart",
//     element: <Cart />,
//   },
//   {
//     path: "/about",
//     element: <About />,
//   },
//   {
//     path: "/products/:id",
//     element: <ProductDetail />, // detail page for individual products
//   },
// ]);

// export default route;

import { createBrowserRouter } from "react-router-dom";
import About from "../Pages/About";
import Cart from "../Pages/Cart";
import Home from "../Pages/Home";
import Product from "../Pages/Product";
import App from "../App";
import ProductDetail from "../Pages/ProductDetails";
import AboutDetails from "../Pages/AboutDetails";
import Signup from "../Pages/Signup";

const route = createBrowserRouter([
  {
    path: "/",
    element: <App />, // Acts as layout
    children: [
      {
        index: true, // this is the default route for "/"
        element: <Home />,
      },
      {
        path: "products",
        element: <Product />,
      },
      {
        path: "products/:id",
        element: <ProductDetail />,
      },
      {
        path: "cart",
        element: <Cart />,
      },
      {
        path: "about",
        element: <About />,
      },
      {
        path: "about/details",
        element: <AboutDetails />,
      },

      { path: "signup", element: <Signup /> },
    ],
  },
]);

export default route;

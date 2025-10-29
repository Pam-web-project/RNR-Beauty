// import React from "react";
// import Navbar from "./Component/Navbar";
// import { Link, Outlet } from "react-router";
// import Counter from "./redux/Counter";
// import ThemeToggle from "./redux/ThemeToggle";
// import Debouncing from "./Debouncing/Debouncing";
// import ProductList from "./custom hooks/ProductList";
// import { useSelector } from "react-redux";
// import Footer from "./Component/Footer";

// function App() {
//   const darkMode = useSelector((state) => state.theme.darkmode); // ✅ get darkmode from Redux
//   return (
//     <div
//       className={
//         darkMode
//           ? "bg-gray-900 text-white min-h-screen"
//           : "bg-white text-black min-h-screen"
//       }
//     >
//       <div>
//         <Navbar />
//         <main>
//           <Outlet />
//         </main>
//         <Footer />{" "}
//       </div>

//       {/* <Counter /> */}
//       {/* <ThemeToggle /> */}

//       {/* <Debouncing /> */}
//       {/* <ProductList /> */}
//     </div>
//   );
// }

// export default App;

// // import React from "react";
// // import TodoInput from "./redux/TodoInput";
// // import ProductFetch from "./fetch/ProductFetch";

// // function App() {
// //   return (
// //     <div>
// //       <TodoInput />
// //       <ProductFetch />
// //     </div>
// //   );
// // }

// // export default App;

//...

import React from "react";
import Navbar from "./Component/Navbar";
import { Outlet } from "react-router";
import { useSelector } from "react-redux";
import Footer from "./Component/Footer";

// ✅ Import PayPal Script Provider
import { PayPalScriptProvider } from "@paypal/react-paypal-js";

function App() {
  const darkMode = useSelector((state) => state.theme.darkmode);

  // ✅ PayPal config
  const initialOptions = {
    "client-id": "sb", // ✅ SANDBOX ID
    currency: "USD",
    intent: "capture",
  };

  return (
    <PayPalScriptProvider options={initialOptions}>
      <div
        className={
          darkMode
            ? "bg-gray-900 text-white min-h-screen"
            : "bg-white text-black min-h-screen"
        }
      >
        <Navbar />
        <main>
          <Outlet />
        </main>
        <Footer />
      </div>
    </PayPalScriptProvider>
  );
}

export default App;

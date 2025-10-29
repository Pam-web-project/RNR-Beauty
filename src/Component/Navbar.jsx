// // import React from "react";
// // import { Link } from "react-router";

// // function Navbar() {
// //   return (
// //     <div className="bg-amber-100 p-4">
// //       <ul className="flex justify-around text-3xl ">
// //         <Link to={"/"}>Home</Link>
// //         <Link to={"/about"}>About</Link>
// //         <Link to={"/cart"}>Cart</Link>
// //         <Link to={"/products"}>Product</Link>
// //         <Link to={"/products/:id"}>ProductDetails</Link>
// //       </ul>
// //     </div>
// //   );
// // }

// // export default Navbar;

// //newcode

// import React, { useState, useEffect } from "react";
// import { useDispatch, useSelector } from "react-redux";
// import { Link, useNavigate } from "react-router-dom"; // Fix: Use react-router-dom for Link
// import { toggleTheme } from "../redux/themeSlice";
// import { UserPlus } from "lucide-react";

// function Navbar() {
//   const [searchInput, setSearchInput] = useState(""); // Actual input from the user
//   const [debouncedValue, setDebouncedValue] = useState(""); // Debounced version of input
//   const [allProducts, setAllProducts] = useState([]); // All products
//   const navigate = useNavigate();

//   //theme mode

//   const dispatch = useDispatch(); // ✅ for toggling theme
//   const darkMode = useSelector((state) => state.theme.darkmode); // ✅ get theme state

//   // Debouncing logic using useEffect
//   useEffect(() => {
//     // Set a timeout to update debounced value after 500ms of inactivity
//     const handler = setTimeout(() => {
//       setDebouncedValue(searchInput);
//     }, 500);

//     // Cleanup function clears previous timeout if input changes within 500ms
//     return () => {
//       clearTimeout(handler);
//     };
//   }, [searchInput]);

//   //fetching products again

//   useEffect(() => {
//     const fetchProducts = async () => {
//       try {
//         const res = await fetch("https://dummyjson.com/products");
//         const data = await res.json();
//         setAllProducts(data.products);
//       } catch (err) {
//         console.error("Error fetching products in Navbar:", err);
//       }
//     };
//     fetchProducts();
//   }, []);

//   // Whenever debouncedValue updates, you can trigger search/filter API calls here
//   useEffect(() => {
//     if (debouncedValue.trim() === "") return;

//     const matchedProduct = allProducts.find((item) =>
//       item.title.toLowerCase().includes(debouncedValue.toLowerCase())
//     );
//     if (matchedProduct) {
//       navigate(`/products/${matchedProduct.id}`);
//     } else {
//       alert("Product not found");
//     }
//   }, [debouncedValue]);
//   return (
//     <div className="bg-[#F2F0EA] p-4 shadow-md">
//       <div className="flex justify-between items-center">
//         {/* Left: Navigation Links */}
//         <ul className="flex  gap-6 text-2xl ml-20 font-semibold">
//           <Link to="/">Home</Link>
//           <Link to="/about">About</Link>
//           <Link to="/cart">Cart</Link>
//           <Link to="/products">Products</Link>
//         </ul>

//         {/* Right: Search Bar */}
//         <div className="relative flex gap-8">
//           <input
//             type="text"
//             placeholder="Search..."
//             className="px-4 py-2 mr-2 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-pink-300"
//             value={searchInput}
//             onChange={(e) => setSearchInput(e.target.value)}
//           />

//           {/* ✅ Theme Toggle Button */}
//           <button
//             onClick={() => dispatch(toggleTheme())}
//             className="px-3 py-2 bg-green-600 text-white rounded hover:bg-green-700 transition"
//           >
//             {darkMode ? "☀️ Light" : "🌙 Dark"}
//           </button>

//           <Link
//             to="/signup"
//             className="flex  items-center gap-1 px-3 py-2 rounded text-blue-700 hover:text-white hover:bg-blue-500 transition"
//           >
//             <UserPlus size={28} />
//             <span className="text-sm font-medium">Signup</span>
//           </Link>
//         </div>
//       </div>
//     </div>
//   );
// }

// export default Navbar;

//.............

import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { toggleTheme } from "../redux/themeSlice";
import { UserPlus } from "lucide-react";

function Navbar() {
  const [searchInput, setSearchInput] = useState("");
  const [debouncedValue, setDebouncedValue] = useState("");
  const [allProducts, setAllProducts] = useState([]);
  const navigate = useNavigate();

  const dispatch = useDispatch();
  const darkMode = useSelector((state) => state.theme.darkmode);

  // Debouncing logic
  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedValue(searchInput);
    }, 500);
    return () => {
      clearTimeout(handler);
    };
  }, [searchInput]);

  // Fetch products
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await fetch("https://dummyjson.com/products");
        const data = await res.json();
        setAllProducts(data.products);
      } catch (err) {
        console.error("Error fetching products in Navbar:", err);
      }
    };
    fetchProducts();
  }, []);

  // Search logic
  useEffect(() => {
    if (debouncedValue.trim() === "") return;
    const matchedProduct = allProducts.find((item) =>
      item.title.toLowerCase().includes(debouncedValue.toLowerCase())
    );
    if (matchedProduct) {
      navigate(`/products/${matchedProduct.id}`);
    } else {
      alert("Product not found");
    }
  }, [debouncedValue]);

  return (
    // ✅ Apply conditional theme styling to the wrapper div
    <div
      className={`p-4 shadow-md transition-all duration-300 ${
        darkMode ? "bg-gray-900 text-white" : "bg-pink-100 text-gray-900"
      }`}
    >
      <div className="flex justify-between items-center">
        {/* Navigation Links */}
        <ul className="flex gap-6 text-2xl ml-20 font-semibold">
          <Link to="/">Home</Link>
          <Link to="/about">About</Link>
          <Link to="/cart">Cart</Link>
          <Link to="/products">Products</Link>
        </ul>

        {/* Search Bar and Actions */}
        <div className="relative flex gap-8">
          <input
            type="text"
            placeholder="Search..."
            className="px-4 py-2 mr-2 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-pink-300"
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
          />

          {/* ✅ Theme Toggle Button */}
          <button
            onClick={() => dispatch(toggleTheme())}
            className="px-3 py-2 bg-pink-400 text-white rounded hover:bg-red-700 transition"
          >
            {darkMode ? "☀️ Light" : "🌙 Dark"}
          </button>

          {/* ✅ Signup Link styled conditionally based on theme */}
          <Link
            to="/signup"
            className={`flex items-center gap-1 px-3 py-2 rounded transition ${
              darkMode
                ? "text-white hover:bg-blue-600"
                : "text-blue-700 hover:bg-blue-500 hover:text-white"
            }`}
          >
            <UserPlus size={28} />
            <span className="text-sm font-medium">Signup</span>
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Navbar;

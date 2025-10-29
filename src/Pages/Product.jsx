import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function Product() {
  const navigate = useNavigate();
  const [product, setProduct] = useState([]);
  const fetchProduct = async () => {
    try {
      const response = await fetch("https://dummyjson.com/products?limit=10");
      const result = await response.json();
      console.log(result);
      setProduct(result.products);
    } catch (err) {
      console.log(err, "error");
    }
  };
  useEffect(() => {
    fetchProduct();
  }, []);
  return (
    <div
      className="min-h-screen bg-cover bg-center py-10"
      style={{
        backgroundImage:
          "url('https://cdn.pixabay.com/photo/2023/02/01/21/40/pink-7761356_1280.png')",
      }}
    >
      <h1 className="text-4xl font-bold text-center text-black drop-shadow-lg mb-10">
        Explore Our Products 💄
      </h1>

      <div className="flex flex-wrap p-3 justify-around text-center gap-6 px-4 ">
        {product.map((item) => {
          return (
            <ul
              className="bg-white/80 backdrop-blur-sm border border-gray-200 rounded-xl shadow-md p-4 w-72 hover:scale-105 transition-transform duration-300"
              key={item.id}
            >
              <li className="text-lg font-semibold text-rose-600 mb-2">
                {item.title}
              </li>
              <li>
                <img src={item.thumbnail} />
              </li>
              <li className="text-gray-700 font-medium mb-1">
                Price :${item.price}
              </li>
              <li className="text-yellow-500 font-medium mb-3">
                Rating :⭐️{item.rating}
              </li>
              <li>{item.total}</li>
              <button
                className="px-4 py-2 bg-pink-500  text-white rounded-2xl hover:bg-blue-700 transition"
                onClick={() => navigate(`/products/${item.id}`)}
              >
                Click to view details
              </button>
            </ul>
          );
        })}
      </div>
    </div>
  );
}

export default Product;

//.............

// import React, { useEffect, useState } from "react";
// import { useNavigate } from "react-router-dom";
// import Api from "../assets/productApi.json"; // Already parsed JSON

// function Product() {
//   const navigate = useNavigate();
//   const [product, setProduct] = useState([]);

//   useEffect(() => {
//     setProduct(Api); // No need to fetch or parse
//   }, []);

//   return (
//     <div
//       className="min-h-screen bg-cover bg-center py-10"
//       style={{
//         backgroundImage:
//           "url('https://cdn.pixabay.com/photo/2023/02/01/21/40/pink-7761356_1280.png')",
//       }}
//     >
//       <h1 className="text-4xl font-bold text-center text-black drop-shadow-lg mb-10">
//         Explore Our Products 💄
//       </h1>

//       <div className="flex flex-wrap p-3 justify-around text-center gap-6 px-4 ">
//         {product.map((item) => (
//           <ul
//             className="bg-white/80 backdrop-blur-sm border border-gray-200 rounded-xl shadow-md p-4 w-72 hover:scale-105 transition-transform duration-300"
//             key={item.id}
//           >
//             <li className="text-lg font-semibold text-rose-600 mb-2">
//               {item.title}
//             </li>
//             <li>
//               <img
//                 src={item.thumbnail}
//                 alt={item.title}
//                 className="h-40 w-full object-cover rounded-md"
//               />
//             </li>
//             <li className="text-gray-700 font-medium mb-1">
//               Price: ${item.price}
//             </li>
//             <li className="text-yellow-500 font-medium mb-3">
//               Rating: ⭐️{item.rating}
//             </li>
//             <button
//               className="px-4 py-2 bg-blue-500 text-white rounded-2xl hover:bg-blue-700 transition"
//               onClick={() => navigate(`/products/${item.id}`)}
//             >
//               Click to view details
//             </button>
//           </ul>
//         ))}
//       </div>
//     </div>
//   );
// }

// export default Product;

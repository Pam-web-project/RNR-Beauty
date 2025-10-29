// // import React from "react";
// // import { useCart } from "../context/CartContext";

// // function Cart() {
// //   const { cart, removeFromCart, clearCart } = useCart();

// //   const [address, setAddress] = React.useState({
// //     name: "",
// //     phone: "",
// //     fullAddress: "",
// //     pincode: "",
// //   });

// //   //   return (
// //   //     <div className="p-6 min-h-screen bg-amber-200/40">
// //   //       <h1 className="text-3xl font-bold text-center mb-8 text-gray-800">
// //   //         Your Shopping Cart
// //   //       </h1>

// //   //       <h1 className="text-2xl font-bold mb-4">Your Cart</h1>
// //   //       {cart.length === 0 ? (
// //   //         <p className="text-center text-lg text-gray-600">Your cart is empty.</p>
// //   //       ) : (
// //   //         cart.map((item, index) => (
// //   //           <div
// //   //             key={index}
// //   //             className="border border-gray-200 p-6 mb-6 w-3/6 rounded-xl shadow-md bg-white flex flex-col sm:flex-row items-center gap-6"
// //   //           >
// //   //             <img
// //   //               src={item.thumbnail}
// //   //               alt={item.title}
// //   //               className="w-32 h-32 object-cover rounded"
// //   //             />

// //   //             <div className="flex-1 text-left">
// //   //               <h2 className="font-semibold text-lg text-gray-800 mb-2">
// //   //                 {item.title}
// //   //               </h2>
// //   //               <p className="text-gray-600 mb-1">
// //   //                 Quantity: <span className="font-medium">{item.quantity}</span>
// //   //               </p>
// //   //               <p className="text-gray-600 mb-2">
// //   //                 Total:{" "}
// //   //                 <span className="font-semibold">
// //   //                   ${item.price * item.quantity}
// //   //                 </span>
// //   //               </p>
// //   //               <button
// //   //                 className="mt-2 px-3 py-1 bg-red-600 text-white rounded hover:bg-red-700 transition"
// //   //                 onClick={() => removeFromCart(item.id)}
// //   //               >
// //   //                 Remove
// //   //               </button>
// //   //             </div>
// //   //           </div>
// //   //         ))
// //   //       )}
// //   //     </div>
// //   //   );
// //   // }

// //   return (
// //     <div
// //       className="p-6 min-h-screen bg-amber-200/40"
// //       style={{
// //         backgroundImage: `url('https://cdn.pixabay.com/photo/2020/04/02/05/19/beauty-4993470_1280.jpg')`,
// //         backgroundSize: "cover",
// //       }}
// //     >
// //       <h1 className="text-3xl font-bold text-center mb-8 text-slate-800">
// //         Your Shopping Cart
// //       </h1>

// //       {cart.length === 0 ? (
// //         <p className="text-center  text-black text-2xl">Your cart is empty.</p>
// //       ) : (
// //         <div className="flex flex-col lg:flex-row gap-8">
// //           {/* Left: Cart Items */}
// //           <div className="w-full lg:w-3/5">
// //             <h1 className="text-2xl text-white font-bold mb-4">Your Cart</h1>

// //             {cart.map((item, index) => (
// //               <div
// //                 key={index}
// //                 className="border border-gray-200 p-6 mb-6 w-6/6 rounded-xl shadow-md bg-white flex flex-col sm:flex-row items-center gap-6"
// //               >
// //                 <img
// //                   src={item.thumbnail}
// //                   alt={item.title}
// //                   className="w-32 h-32 object-cover rounded"
// //                 />

// //                 <div className="flex-1 text-left">
// //                   <h2 className="font-semibold text-lg text-gray-800 mb-2">
// //                     {item.title}
// //                   </h2>
// //                   <p className="text-gray-600 mb-1">
// //                     Quantity:{" "}
// //                     <span className="font-medium">{item.quantity}</span>
// //                   </p>
// //                   <p className="text-gray-600 mb-2">
// //                     Total:{" "}
// //                     <span className="font-semibold">
// //                       ${item.price * item.quantity}
// //                     </span>
// //                   </p>
// //                   <button
// //                     className="mt-2 px-3 py-1 bg-red-600 text-white rounded hover:bg-red-700 transition"
// //                     onClick={() => removeFromCart(item.id)}
// //                   >
// //                     Remove
// //                   </button>
// //                 </div>
// //               </div>
// //             ))}
// //           </div>

// //           {/* Right: Checkout Card */}
// //           <div className="w-full lg:w-2/5">
// //             <div className="bg-white rounded-xl shadow-lg p-6 mt-40">
// //               <h2 className="text-xl text-center font-semibold mb-4 text-gray-800">
// //                 Delivery Address
// //               </h2>
// //               <div className="mb-6 text-gray-700 text-sm leading-relaxed">
// //                 <input
// //                   type="text"
// //                   placeholder="Name"
// //                   value={address.name}
// //                   onChange={(e) =>
// //                     setAddress({ ...address, name: e.target.value })
// //                   }
// //                   className="w-full mb-4 border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring focus:border-blue-300"
// //                 />

// //                 <input
// //                   type="number"
// //                   placeholder="Phone Number"
// //                   value={address.phoneNumber}
// //                   onChange={(e) =>
// //                     setAddress({ ...address, phoneNumber: e.target.value })
// //                   }
// //                   className="w-full mb-4 border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring focus:border-blue-300"
// //                 />

// //                 <textarea
// //                   type="fullAddress"
// //                   placeholder="address"
// //                   value={address.fullAddress}
// //                   onChange={(e) =>
// //                     setAddress({ ...address, fullAddress: e.target.value })
// //                   }
// //                   className="w-full mb-4 border border-gray-300 rounded px-3 py-2
// //                   focus:outline-none focus:ring focus:border-blue-300"
// //                 ></textarea>

// //                 <input
// //                   type="text"
// //                   placeholder="Pincode"
// //                   value={address.pincode}
// //                   onChange={(e) =>
// //                     setAddress({ ...address, pincode: e.target.value })
// //                   }
// //                   className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring focus:border-blue-300"
// //                 />
// //               </div>

// //               <hr className="my-4" />

// //               <div className="flex justify-between mb-4 text-lg text-gray-800">
// //                 <span>Total Amount</span>
// //                 <span className="font-bold">
// //                   $
// //                   {cart.length > 0 &&
// //                     cart
// //                       .map((item) => item.price * item.quantity)
// //                       .reduce((a, b) => a + b)}
// //                 </span>
// //               </div>

// //               <button
// //                 className="w-full bg-green-600 text-white py-3 rounded-xl font-semibold hover:bg-green-700 transition"
// //                 onClick={() => {
// //                   alert("order placedsuccessfully");
// //                   clearCart();
// //                 }}
// //               >
// //                 Proceed to Checkout
// //               </button>
// //             </div>
// //           </div>
// //         </div>
// //       )}
// //     </div>
// //   );
// // }

// // export default Cart;

import React, { useState } from "react";
import { useCart } from "../context/CartContext";
import PayPalCheckout from "../Component/PayPalCheckout";

function Cart() {
  const { cart, removeFromCart, clearCart } = useCart();

  const [address, setAddress] = useState({
    name: "",
    phoneNumber: "",
    fullAddress: "",
    pincode: "",
  });

  const totalAmount = cart
    .map((item) => item.price * item.quantity)
    .reduce((a, b) => a + b, 0)
    .toFixed(2);

  const isAddressFilled =
    address.name &&
    address.phoneNumber &&
    address.fullAddress &&
    address.pincode;

  const handlePaymentSuccess = (details) => {
    alert(`Payment successful, ${details.payer.name.given_name}!`);
    clearCart();
  };

  return (
    <div
      className="p-6 min-h-screen bg-amber-200/40"
      style={{
        backgroundImage: `url('https://cdn.pixabay.com/photo/2020/04/02/05/19/beauty-4993470_1280.jpg')`,
        backgroundSize: "cover",
      }}
    >
      <h1 className="text-3xl font-bold text-center mb-8 text-slate-800">
        Your Shopping Cart
      </h1>

      {cart.length === 0 ? (
        <p className="text-center text-black text-2xl">Your cart is empty.</p>
      ) : (
        <div className="flex flex-col lg:flex-row gap-6 justify-between">
          {/* Cart Items (same as before) */}
          <div className="w-full lg:w-[65%] flex flex-col items-center">
            <h2 className="text-2xl text-white font-bold mb-4 self-start">
              Your Cart
            </h2>
            {cart.map((item, index) => (
              <div
                key={index}
                className="w-full max-w-lg mx-auto border border-gray-200 p-4 mb-6 rounded-xl bg-white hover:shadow-xl hover:border-blue-400 transition-all duration-300 flex gap-4 sm:gap-6 transform hover:scale-[1.01]"
              >
                <img
                  src={item.thumbnail}
                  alt={item.title}
                  className="w-24 h-24 sm:w-28 sm:h-28 object-cover rounded shadow-sm"
                />
                <div className="flex-1 min-w-0 text-left flex flex-col justify-between">
                  <h3 className="font-semibold text-lg text-gray-800">
                    {item.title}
                  </h3>
                  <div className="flex items-center justify-between mt-2">
                    <p className="text-gray-600 text-sm">
                      Quantity:{" "}
                      <span className="font-medium">{item.quantity}</span>
                    </p>
                    <button
                      className="px-3 py-1 bg-red-600 text-white rounded hover:bg-red-700 transition text-sm"
                      onClick={() => removeFromCart(item.id)}
                    >
                      Remove
                    </button>
                  </div>
                  <p className="mt-3 text-sm text-gray-700">
                    Total:{" "}
                    <span className="inline-block bg-blue-100 text-blue-700 px-2 py-1 rounded font-semibold">
                      ${item.price * item.quantity}
                    </span>
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Checkout Card */}
          <div className="w-full lg:w-[35%] lg:ml-[-20px]">
            <div className="bg-white rounded-xl shadow-lg p-6 mt-6">
              <h2 className="text-xl text-center font-semibold mb-4 text-gray-800">
                Delivery Address
              </h2>
              <div className="mb-6 text-gray-700 text-sm leading-relaxed">
                <input
                  type="text"
                  placeholder="Name"
                  value={address.name}
                  onChange={(e) =>
                    setAddress({ ...address, name: e.target.value })
                  }
                  className="w-full mb-4 border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring focus:border-blue-300"
                />

                <input
                  type="number"
                  placeholder="Phone Number"
                  value={address.phoneNumber}
                  onChange={(e) =>
                    setAddress({ ...address, phoneNumber: e.target.value })
                  }
                  className="w-full mb-4 border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring focus:border-blue-300"
                />

                <textarea
                  placeholder="Address"
                  value={address.fullAddress}
                  onChange={(e) =>
                    setAddress({ ...address, fullAddress: e.target.value })
                  }
                  className="w-full mb-4 border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring focus:border-blue-300"
                ></textarea>

                <input
                  type="text"
                  placeholder="Pincode"
                  value={address.pincode}
                  onChange={(e) =>
                    setAddress({ ...address, pincode: e.target.value })
                  }
                  className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring focus:border-blue-300"
                />
              </div>

              <hr className="my-4" />

              <div className="flex justify-between mb-4 text-lg text-gray-800">
                <span>Total Amount</span>
                <span className="font-bold">${totalAmount}</span>
              </div>

              {isAddressFilled ? (
                <PayPalCheckout
                  amount={totalAmount}
                  onSuccess={handlePaymentSuccess}
                />
              ) : (
                <p className="text-red-600 text-sm mt-2 text-center">
                  Please fill in all address fields to proceed with payment.
                </p>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Cart;

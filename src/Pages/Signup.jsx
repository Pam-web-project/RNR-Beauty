// import React from "react";
// import { useFormik } from "formik";
// import * as Yup from "yup";

// function Signup() {
//   const formik = useFormik({
//     initialValues: {
//       fullName: "",
//       email: "",
//       password: "",
//     },
//     validationSchema: Yup.object({
//       fullName: Yup.string().required("Full name is required"),
//       email: Yup.string().email("Invalid email").required("Email is required"),
//       password: Yup.string()
//         .min(6, "Minimum 6 characters")
//         .required("Password is required"),
//     }),
//     onSubmit: (values) => {
//       alert("Signed in successful");
//       console.log(values);
//     },
//   });

//   return (
//     <div
//       className="bg-cover bg-center min-h-screen flex items-center justify-center"
//       style={{
//         backgroundImage:
//           "url('https://cdn.pixabay.com/photo/2023/02/01/21/40/pink-7761356_1280.png')", // Replace with your image URL
//       }}
//     >
//       <form
//         onSubmit={formik.handleSubmit}
//         className="bg-white p-8 rounded-xl shadow-lg w-full max-w-md space-y-4"
//       >
//         <h2 className="text-2xl font-bold text-center">Sign Up</h2>

//         <div>
//           <label className="block mb-1">Full Name</label>
//           <input
//             type="text"
//             name="fullName"
//             onChange={formik.handleChange}
//             onBlur={formik.handleBlur}
//             value={formik.values.fullName}
//             className="w-full border px-3 py-2 rounded"
//           />
//           {formik.touched.fullName && formik.errors.fullName && (
//             <p className="text-red-500 text-sm">{formik.errors.fullName}</p>
//           )}
//         </div>

//         <div>
//           <label className="block mb-1">Email</label>
//           <input
//             type="email"
//             name="email"
//             onChange={formik.handleChange}
//             onBlur={formik.handleBlur}
//             value={formik.values.email}
//             className="w-full border px-3 py-2 rounded"
//           />
//           {formik.touched.email && formik.errors.email && (
//             <p className="text-red-500 text-sm">{formik.errors.email}</p>
//           )}
//         </div>

//         <div>
//           <label className="block mb-1">Password</label>
//           <input
//             type="password"
//             name="password"
//             onChange={formik.handleChange}
//             onBlur={formik.handleBlur}
//             value={formik.values.password}
//             className="w-full border px-3 py-2 rounded"
//           />
//           {formik.touched.password && formik.errors.password && (
//             <p className="text-red-500 text-sm">{formik.errors.password}</p>
//           )}
//         </div>

//         <button
//           type="submit"
//           className="w-full bg-green-600 text-white py-2 rounded hover:bg-green-700 transition"
//         >
//           Sign Up
//         </button>
//       </form>
//     </div>
//   );
// }

// export default Signup;
//............................

// import React from "react";
// import { useFormik } from "formik";
// import * as Yup from "yup";

// function Signup() {
//   const formik = useFormik({
//     initialValues: {
//       fullName: "",
//       email: "",
//       password: "",
//     },
//     validationSchema: Yup.object({
//       fullName: Yup.string().required("Full name is required"),
//       email: Yup.string().email("Invalid email").required("Email is required"),
//       password: Yup.string()
//         .min(6, "Minimum 6 characters")
//         .required("Password is required"),
//     }),
//     onSubmit: (values) => {
//       alert("Signed in successful");
//       console.log(values);
//     },
//   });

//   return (
//     <div
//       className="bg-cover bg-center min-h-screen flex items-center justify-center dark:bg-black"
//       style={{
//         backgroundImage:
//           "url('https://cdn.pixabay.com/photo/2023/02/01/21/40/pink-7761356_1280.png')",
//       }}
//     >
//       <form
//         onSubmit={formik.handleSubmit}
//         className="bg-white dark:bg-gray-800 p-8 rounded-xl shadow-lg dark:shadow-gray-700 w-full max-w-md space-y-4"
//       >
//         <h2 className="text-2xl font-bold text-center dark:text-white">
//           Sign Up
//         </h2>

//         <div>
//           <label className="block mb-1 dark:text-white">Full Name</label>
//           <input
//             type="text"
//             name="fullName"
//             onChange={formik.handleChange}
//             onBlur={formik.handleBlur}
//             value={formik.values.fullName}
//             className="w-full border px-3 py-2 rounded dark:bg-gray-700 dark:text-white dark:border-gray-600"
//           />
//           {formik.touched.fullName && formik.errors.fullName && (
//             <p className="text-red-500 text-sm">{formik.errors.fullName}</p>
//           )}
//         </div>

//         <div>
//           <label className="block mb-1 dark:text-white">Email</label>
//           <input
//             type="email"
//             name="email"
//             onChange={formik.handleChange}
//             onBlur={formik.handleBlur}
//             value={formik.values.email}
//             className="w-full border px-3 py-2 rounded dark:bg-gray-700 dark:text-white dark:border-gray-600"
//           />
//           {formik.touched.email && formik.errors.email && (
//             <p className="text-red-500 text-sm">{formik.errors.email}</p>
//           )}
//         </div>

//         <div>
//           <label className="block mb-1 dark:text-white">Password</label>
//           <input
//             type="password"
//             name="password"
//             onChange={formik.handleChange}
//             onBlur={formik.handleBlur}
//             value={formik.values.password}
//             className="w-full border px-3 py-2 rounded dark:bg-gray-700 dark:text-white dark:border-gray-600"
//           />
//           {formik.touched.password && formik.errors.password && (
//             <p className="text-red-500 text-sm">{formik.errors.password}</p>
//           )}
//         </div>

//         <button
//           type="submit"
//           className="w-full bg-green-600 text-white py-2 rounded hover:bg-green-700 transition dark:bg-green-500 dark:hover:bg-green-600"
//         >
//           Sign Up
//         </button>
//       </form>
//     </div>
//   );
// }

// export default Signup;

// import React from "react";
// import { useSelector } from "react-redux";
// import { useFormik } from "formik";
// import * as Yup from "yup";

// function Signup() {
//   const darkMode = useSelector((state) => state.theme.darkmode);

//   const formik = useFormik({
//     initialValues: {
//       fullName: "",
//       email: "",
//       password: "",
//     },
//     validationSchema: Yup.object({
//       fullName: Yup.string().required("Full name is required"),
//       email: Yup.string().email("Invalid email").required("Email is required"),
//       password: Yup.string()
//         .min(6, "Minimum 6 characters")
//         .required("Password is required"),
//     }),
//     onSubmit: (values) => {
//       alert("Signed in successful");
//       console.log(values);
//     },
//   });

//   const themeClasses = darkMode
//     ? "bg-gray-900 text-white"
//     : "bg-white text-gray-900";

//   return (
//     <div
//       className={`bg-cover bg-center min-h-screen flex items-center justify-center transition-all duration-300 ${
//         darkMode ? "bg-gray-900" : "bg-gray-100"
//       }`}
//       style={{
//         backgroundImage:
//           "url('https://cdn.pixabay.com/photo/2023/02/01/21/40/pink-7761356_1280.png')",
//       }}
//     >
//       <form
//         onSubmit={formik.handleSubmit}
//         className={`p-8 rounded-xl shadow-lg w-full max-w-md space-y-4 ${themeClasses}`}
//       >
//         <h2 className="text-2xl font-bold text-center">Sign Up</h2>

//         <div>
//           <label className="block mb-1">Full Name</label>
//           <input
//             type="text"
//             name="fullName"
//             onChange={formik.handleChange}
//             onBlur={formik.handleBlur}
//             value={formik.values.fullName}
//             className="w-full bg-slate-700 border px-3 py-2 rounded text-black"
//           />
//           {formik.touched.fullName && formik.errors.fullName && (
//             <p className="text-red-500 text-sm">{formik.errors.fullName}</p>
//           )}
//         </div>

//         <div>
//           <label className="block mb-1">Email</label>
//           <input
//             type="email"
//             name="email"
//             onChange={formik.handleChange}
//             onBlur={formik.handleBlur}
//             value={formik.values.email}
//             className="w-full bg-slate-700 border px-3 py-2 rounded text-black"
//           />
//           {formik.touched.email && formik.errors.email && (
//             <p className="text-red-500 text-sm">{formik.errors.email}</p>
//           )}
//         </div>

//         <div>
//           <label className="block mb-1">Password</label>
//           <input
//             type="password"
//             name="password"
//             onChange={formik.handleChange}
//             onBlur={formik.handleBlur}
//             value={formik.values.password}
//             className="w-full bg-slate-700 border px-3 py-2 rounded text-black"
//           />
//           {formik.touched.password && formik.errors.password && (
//             <p className="text-red-500 text-sm">{formik.errors.password}</p>
//           )}
//         </div>

//         <button
//           type="submit"
//           className="w-full bg-green-600 text-white py-2 rounded hover:bg-green-700 transition"
//         >
//           Sign Up
//         </button>
//       </form>
//     </div>
//   );
// }

// export default Signup;

// import React, { useState } from "react";
// import { useSelector } from "react-redux";
// import axios from "axios";
// import { useFormik } from "formik";
// import * as Yup from "yup";

// function Signup() {
//   const darkMode = useSelector((state) => state.theme.darkmode);
//   const [otpSent, setOtpSent] = useState(false);
//   const [otp, setOtp] = useState("");
//   const [message, setMessage] = useState("");
//   const [loading, setLoading] = useState(false);

//   const formik = useFormik({
//     initialValues: {
//       fullName: "",
//       email: "",
//       password: "",
//       phoneNumber: "",
//     },
//     validationSchema: Yup.object({
//       fullName: Yup.string().required("Full name is required"),
//       email: Yup.string().email("Invalid email").required("Email is required"),
//       password: Yup.string()
//         .min(6, "Minimum 6 characters")
//         .required("Password is required"),
//       phoneNumber: Yup.string()
//         .matches(/^\d{10}$/, "Enter a valid 10-digit phone number")
//         .required("Phone number is required"),
//     }),
//     onSubmit: async (values) => {
//       setLoading(true);
//       try {
//         if (!otpSent) {
//           await axios.post("http://localhost:5000/api/send-otp", {
//             phoneNumber: values.phoneNumber,
//           });
//           setOtpSent(true);
//           setMessage("✅ OTP sent to your phone.");
//         } else {
//           await axios.post("http://localhost:5000/api/verify-otp", {
//             phoneNumber: values.phoneNumber,
//             otp,
//           });
//           alert("✅ Signed up successfully!");
//           console.log("User data:", values);
//           setMessage("🎉 OTP Verified! Account Created.");
//         }
//       } catch (error) {
//         if (!otpSent) {
//           setMessage("❌ Failed to send OTP. Try again.", error);
//         } else {
//           setMessage("❌ Invalid OTP. Please try again.", error);
//         }
//       } finally {
//         setLoading(false);
//       }
//     },
//   });

//   const themeClasses = darkMode
//     ? "bg-gray-900 text-white"
//     : "bg-white text-gray-900";

//   return (
//     <div
//       className={`min-h-screen flex items-center justify-center ${
//         darkMode ? "bg-gray-900" : "bg-gray-100"
//       }`}
//     >
//       <form
//         onSubmit={formik.handleSubmit}
//         className={`p-8 rounded-xl shadow-lg w-full max-w-md space-y-4 ${themeClasses}`}
//       >
//         <h2 className="text-2xl font-bold text-center">Sign Up</h2>

//         <div>
//           <label className="block mb-1">Full Name</label>
//           <input
//             type="text"
//             name="fullName"
//             onChange={formik.handleChange}
//             onBlur={formik.handleBlur}
//             value={formik.values.fullName}
//             className="w-full bg-slate-100 border px-3 py-2 rounded text-black"
//           />
//           {formik.touched.fullName && formik.errors.fullName && (
//             <p className="text-red-500 text-sm">{formik.errors.fullName}</p>
//           )}
//         </div>

//         <div>
//           <label className="block mb-1">Email</label>
//           <input
//             type="email"
//             name="email"
//             onChange={formik.handleChange}
//             onBlur={formik.handleBlur}
//             value={formik.values.email}
//             className="w-full bg-slate-100 border px-3 py-2 rounded text-black"
//           />
//           {formik.touched.email && formik.errors.email && (
//             <p className="text-red-500 text-sm">{formik.errors.email}</p>
//           )}
//         </div>

//         <div>
//           <label className="block mb-1">Password</label>
//           <input
//             type="password"
//             name="password"
//             onChange={formik.handleChange}
//             onBlur={formik.handleBlur}
//             value={formik.values.password}
//             className="w-full bg-slate-100 border px-3 py-2 rounded text-black"
//           />
//           {formik.touched.password && formik.errors.password && (
//             <p className="text-red-500 text-sm">{formik.errors.password}</p>
//           )}
//         </div>

//         <div>
//           <label className="block mb-1">Phone Number</label>
//           <input
//             type="text"
//             name="phoneNumber"
//             onChange={formik.handleChange}
//             onBlur={formik.handleBlur}
//             value={formik.values.phoneNumber}
//             className="w-full bg-slate-100 border px-3 py-2 rounded text-black"
//           />
//           {formik.touched.phoneNumber && formik.errors.phoneNumber && (
//             <p className="text-red-500 text-sm">{formik.errors.phoneNumber}</p>
//           )}
//         </div>

//         {otpSent && (
//           <div>
//             <label className="block mb-1">Enter OTP</label>
//             <input
//               type="text"
//               value={otp}
//               onChange={(e) => setOtp(e.target.value)}
//               className="w-full bg-slate-100 border px-3 py-2 rounded text-black"
//               placeholder="Enter the OTP"
//             />
//           </div>
//         )}

//         {message && (
//           <p className="text-center text-sm text-red-600">{message}</p>
//         )}

//         <button
//           type="submit"
//           className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition"
//           disabled={loading}
//         >
//           {loading
//             ? "Processing..."
//             : otpSent
//             ? "Verify OTP & Sign Up"
//             : "Send OTP"}
//         </button>
//       </form>
//     </div>
//   );
// }

// export default Signup;

import React, { useState } from "react";
import { useSelector } from "react-redux";
import axios from "axios";
import { useFormik } from "formik";
import * as Yup from "yup";

function Signup() {
  const darkMode = useSelector((state) => state.theme.darkmode);
  const [otpSent, setOtpSent] = useState(false);
  const [otp, setOtp] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const formik = useFormik({
    initialValues: {
      fullName: "",
      email: "",
      password: "",
      phoneNumber: "",
    },
    validationSchema: Yup.object({
      fullName: Yup.string().required("Full name is required"),
      email: Yup.string().email("Invalid email").required("Email is required"),
      password: Yup.string()
        .min(6, "Minimum 6 characters")
        .required("Password is required"),
      phoneNumber: Yup.string()
        .matches(/^\d{10}$/, "Enter a valid 10-digit phone number")
        .required("Phone number is required"),
    }),
    onSubmit: async (values) => {
      setLoading(true);
      try {
        if (!otpSent) {
          // Step 1: Send OTP
          const response = await axios.post(
            "http://localhost:5000/api/send-otp",
            {
              phoneNumber: values.phoneNumber,
            }
          );
          setOtpSent(true);
          setMessage("✅ OTP sent to your phone.");
          console.log("OTP Send Response:", response.data);
        } else {
          // Step 2: Verify OTP
          const response = await axios.post(
            "http://localhost:5000/api/verify-otp",
            {
              phoneNumber: values.phoneNumber,
              otp,
            }
          );

          alert("✅ Signed up successfully!");
          console.log("User Data:", values);
          setMessage("🎉 OTP Verified! Account Created.");
          console.log("OTP Verification Response:", response.data);
        }
      } catch (error) {
        const errorMsg = error.response?.data?.message || error.message;
        setMessage(
          otpSent
            ? `❌ Invalid OTP. Please try again.`
            : `❌ Failed to send OTP: ${errorMsg}`
        );
        console.error(error);
      } finally {
        setLoading(false);
      }
    },
  });

  const themeClasses = darkMode
    ? "bg-gray-900 text-white"
    : "bg-white text-gray-900";

  return (
    <div
      className={`min-h-screen flex items-center justify-center ${
        darkMode ? "bg-gray-900" : "bg-gray-100"
      }`}
    >
      <form
        onSubmit={formik.handleSubmit}
        className={`p-8 rounded-xl shadow-lg w-full max-w-md space-y-4 ${themeClasses}`}
      >
        <h2 className="text-2xl font-bold text-center">Sign Up</h2>

        {/* Full Name */}
        <div>
          <label className="block mb-1">Full Name</label>
          <input
            type="text"
            name="fullName"
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            value={formik.values.fullName}
            className="w-full bg-slate-100 border px-3 py-2 rounded text-black"
          />
          {formik.touched.fullName && formik.errors.fullName && (
            <p className="text-red-500 text-sm">{formik.errors.fullName}</p>
          )}
        </div>

        {/* Email */}
        <div>
          <label className="block mb-1">Email</label>
          <input
            type="email"
            name="email"
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            value={formik.values.email}
            className="w-full bg-slate-100 border px-3 py-2 rounded text-black"
          />
          {formik.touched.email && formik.errors.email && (
            <p className="text-red-500 text-sm">{formik.errors.email}</p>
          )}
        </div>

        {/* Password */}
        <div>
          <label className="block mb-1">Password</label>
          <input
            type="password"
            name="password"
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            value={formik.values.password}
            className="w-full bg-slate-100 border px-3 py-2 rounded text-black"
          />
          {formik.touched.password && formik.errors.password && (
            <p className="text-red-500 text-sm">{formik.errors.password}</p>
          )}
        </div>

        {/* Phone Number */}
        <div>
          <label className="block mb-1">Phone Number</label>
          <input
            type="text"
            name="phoneNumber"
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            value={formik.values.phoneNumber}
            className="w-full bg-slate-100 border px-3 py-2 rounded text-black"
          />
          {formik.touched.phoneNumber && formik.errors.phoneNumber && (
            <p className="text-red-500 text-sm">{formik.errors.phoneNumber}</p>
          )}
        </div>

        {/* OTP Input */}
        {otpSent && (
          <div>
            <label className="block mb-1">Enter OTP</label>
            <input
              type="text"
              value={otp}
              onChange={(e) => setOtp(e.target.value)}
              className="w-full bg-slate-100 border px-3 py-2 rounded text-black"
              placeholder="Enter the OTP"
            />
          </div>
        )}

        {/* Message */}
        {message && (
          <p className="text-center text-sm text-red-600">{message}</p>
        )}

        {/* Submit Button */}
        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition"
          disabled={loading}
        >
          {loading
            ? "Processing..."
            : otpSent
            ? "Verify OTP & Sign Up"
            : "Send OTP"}
        </button>
      </form>
    </div>
  );
}

export default Signup;

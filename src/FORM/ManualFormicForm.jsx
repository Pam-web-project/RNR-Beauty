// import React from "react";
// import { useFormik } from "formik";
// import * as Yup from "yup";
// import { useNavigate } from "react-router";

// const phoneRegExp = /^[6-9]\d{9}$/;

// const validationSchema = Yup.object({
//   fullName: Yup.string()
//     .min(3, "minimum 3 character")
//     .max(50, "max 50 character")
//     .required("fullname is required"),

//   email: Yup.string()
//     .email("invalid email address")
//     .required("email is required"),

//   password: Yup.string()
//     .min(8, "min 8 character")
//     .required("password is required")
//     .matches(
//       /^(?=.*[A-Z])(?=.*[!@#$&*])(?=.*[0-9]).*$/,
//       "Password must contain at least one uppercase letter, one number, and one special character"
//     ),

//   phone: Yup.string()
//     .matches(phoneRegExp, "phone no is not valid")
//     .required("phone no is required"),

//   gender: Yup.string().required("please select the gender"),

//   country: Yup.string().required("please select the country"),

//   terms: Yup.boolean()
//     .oneOf([true], "you must accept the terms")
//     .required("required"),
// });

// const countries = ["India", "USA", "Canada", "Australia"];

// const ManualFormicForm = () => {
//   const navigate = useNavigate();

//   const formik = useFormik({
//     initialValues: {
//       fullName: "",
//       email: "",
//       password: "",
//       phone: "",
//       gender: "",
//       country: "",
//       terms: false,
//     },
//     validationSchema,
//     onSubmit: (values) => {
//       console.log("submited data", values);
//       navigate("/about/details");
//     },
//   });
//   return (
//     <div className="w-350 p-2 ">
//       <form
//         className="  text-center bg-white  text-lg rounded-2xl  w-full max-w-lg bg-opacity-90 shadow-xl p-8  space-y-6"
//         onSubmit={formik.handleSubmit}
//         style={{ padding: 20, maxWidth: 500, margin: "auto" }}
//       >
//         <h2 className="p-3 text-3xl">To know ,Register..</h2>
//         <div className="flex flex-col gap-5">
//           {/* Full Name */}
//           <div className="flex flex-col space-y-1">
//             <label>Name: </label>
//             <input
//               className="border-1  "
//               name="fullName"
//               type="text"
//               value={formik.values.fullName}
//               onChange={formik.handleChange}
//               onBlur={formik.handleBlur}
//             />
//             {formik.touched.fullName && formik.errors.fullName && (
//               <div style={{ color: "red" }}>{formik.errors.fullName}</div>
//             )}
//           </div>
//           {/* Email */}
//           <div className="flex flex-col space-y-1">
//             <label>Email: </label>
//             <input
//               className="border-1 "
//               name="email"
//               type="email"
//               value={formik.values.email}
//               onChange={formik.handleChange}
//               onBlur={formik.handleBlur}
//             />
//             {formik.touched.email && formik.errors.email && (
//               <div style={{ color: "red" }}>{formik.errors.email}</div>
//             )}
//           </div>

//           {/* password */}

//           <div className="flex flex-col space-y-1">
//             <label>Password: </label>
//             <input
//               className="border-1 "
//               name="password"
//               type="password"
//               value={formik.values.password}
//               onChange={formik.handleChange}
//               onBlur={formik.handleBlur}
//             />
//             {formik.touched.password && formik.errors.password && (
//               <div style={{ color: "red" }}>{formik.errors.password}</div>
//             )}
//           </div>
//           {/* Phone */}
//           <div className="flex flex-col space-y-1">
//             <label>Phone: </label>
//             <input
//               className="border-1 "
//               name="phone"
//               type="number"
//               value={formik.values.phone}
//               onChange={formik.handleChange}
//               onBlur={formik.handleBlur}
//             />
//             {formik.touched.phone && formik.errors.phone && (
//               <div style={{ color: "red" }}>{formik.errors.phone}</div>
//             )}
//           </div>
//           {/* gender */}

//           <div>
//             <label>Gender: </label>
//             <div>
//               <label>
//                 <input
//                   className="border-1"
//                   type="radio"
//                   name="gender"
//                   value="Male"
//                   onChange={formik.handleChange}
//                   checked={formik.values.gender === "Male"}
//                 />
//                 Male
//               </label>

//               <label>
//                 <input
//                   className="border-1 "
//                   type="radio"
//                   name="gender"
//                   value="Female"
//                   onChange={formik.handleChange}
//                   checked={formik.values.gender === "Female"}
//                 />
//                 Female
//               </label>

//               <label>
//                 <input
//                   className="border-1 "
//                   type="radio"
//                   name="gender"
//                   value="Other"
//                   onChange={formik.handleChange}
//                   checked={formik.values.gender === "Other"}
//                 />
//                 Other
//               </label>
//             </div>
//             {formik.touched.gender && formik.errors.gender && (
//               <div style={{ color: "red" }}>{formik.errors.gender}</div>
//             )}
//           </div>
//           {/* countries */}

//           <div>
//             <label>Country: </label>
//             <select
//               name="country"
//               value={formik.values.country}
//               onChange={formik.handleChange}
//               onBlur={formik.handleBlur}
//             >
//               <option value="">Select Country</option>
//               {countries.map((country) => (
//                 <option value={country} key={country}>
//                   {country}
//                 </option>
//               ))}
//             </select>
//             {formik.touched.country && formik.errors.country && (
//               <div style={{ color: "red" }}>{formik.errors.country}</div>
//             )}
//           </div>

//           {/* accept the terms and conditions */}

//           <div>
//             <label>
//               <input
//                 type="checkbox"
//                 name="terms"
//                 value={formik.values.terms}
//                 onChange={formik.handleChange}
//                 checked={formik.values.terms}
//               />{" "}
//               I accept the above terms and conditiond
//             </label>
//             {formik.touched.terms && formik.errors.terms && (
//               <div style={{ color: "red" }}>{formik.errors.terms}</div>
//             )}
//           </div>
//           {/* submit the form */}
//           <button
//             className="bg-green-600 p-3 text-2xl border-2 rounded-4xl"
//             type="submit"
//             style={{ marginTop: 15 }}
//           >
//             Submit
//           </button>
//         </div>
//       </form>
//     </div>
//   );
// };

// export default ManualFormicForm;

//.....................

import React from "react";
import { useFormik } from "formik";
import * as Yup from "yup";
import { useNavigate } from "react-router";
import { useSelector } from "react-redux"; // ✅ to access dark mode state

const phoneRegExp = /^[6-9]\d{9}$/;

const validationSchema = Yup.object({
  fullName: Yup.string()
    .min(3, "Minimum 3 characters")
    .max(50, "Max 50 characters")
    .required("Full name is required"),
  email: Yup.string()
    .email("Invalid email address")
    .required("Email is required"),
  password: Yup.string()
    .min(8, "Minimum 8 characters")
    .required("Password is required")
    .matches(
      /^(?=.*[A-Z])(?=.*[!@#$&*])(?=.*[0-9]).*$/,
      "Password must contain at least one uppercase letter, one number, and one special character"
    ),
  phone: Yup.string()
    .matches(phoneRegExp, "Phone number is not valid")
    .required("Phone number is required"),
  gender: Yup.string().required("Please select the gender"),
  country: Yup.string().required("Please select the country"),
  terms: Yup.boolean()
    .oneOf([true], "You must accept the terms")
    .required("Required"),
});

const countries = ["India", "USA", "Canada", "Australia"];

const ManualFormicForm = () => {
  const navigate = useNavigate();
  const darkMode = useSelector((state) => state.theme.darkmode); // ✅ get dark mode

  const formik = useFormik({
    initialValues: {
      fullName: "",
      email: "",
      password: "",
      phone: "",
      gender: "",
      country: "",
      terms: false,
    },
    validationSchema,
    onSubmit: (values) => {
      console.log("Submitted data", values);
      navigate("/about/details");
    },
  });

  // 🔧 Utility class for input background/text color
  const inputClass = `w-full border px-3 py-2 rounded ${
    darkMode
      ? "bg-gray-800 text-white border-gray-600"
      : "bg-white text-black border-gray-300"
  }`;

  const labelClass = `${darkMode ? "text-white" : "text-black"}`;
  const formClass = `p-8 rounded-xl shadow-lg w-full max-w-md space-y-4 ${
    darkMode ? "bg-gray-900 text-white" : "bg-white text-black"
  }`;

  return (
    <div className="w-400 bg-cover bg-center min-h-screen flex items-center justify-center px-4">
      <form className={formClass} onSubmit={formik.handleSubmit}>
        <h2 className="text-2xl font-bold text-center">Register Now</h2>

        {/* Full Name */}
        <div>
          <label className={`block mb-1 ${labelClass}`}>Full Name</label>
          <input
            type="text"
            name="fullName"
            value={formik.values.fullName}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            className={inputClass}
          />
          {formik.touched.fullName && formik.errors.fullName && (
            <p className="text-red-500 text-sm">{formik.errors.fullName}</p>
          )}
        </div>

        {/* Email */}
        <div>
          <label className={`block mb-1 ${labelClass}`}>Email</label>
          <input
            type="email"
            name="email"
            value={formik.values.email}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            className={inputClass}
          />
          {formik.touched.email && formik.errors.email && (
            <p className="text-red-500 text-sm">{formik.errors.email}</p>
          )}
        </div>

        {/* Password */}
        <div>
          <label className={`block mb-1 ${labelClass}`}>Password</label>
          <input
            type="password"
            name="password"
            value={formik.values.password}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            className={inputClass}
          />
          {formik.touched.password && formik.errors.password && (
            <p className="text-red-500 text-sm">{formik.errors.password}</p>
          )}
        </div>

        {/* Phone */}
        <div>
          <label className={`block mb-1 ${labelClass}`}>Phone</label>
          <input
            type="number"
            name="phone"
            value={formik.values.phone}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            className={inputClass}
          />
          {formik.touched.phone && formik.errors.phone && (
            <p className="text-red-500 text-sm">{formik.errors.phone}</p>
          )}
        </div>

        {/* Gender */}
        <div>
          <label className={`block mb-1 ${labelClass}`}>Gender</label>
          <div className="flex gap-4">
            {["Male", "Female", "Other"].map((g) => (
              <label
                key={g}
                className={`flex items-center gap-1 ${labelClass}`}
              >
                <input
                  type="radio"
                  name="gender"
                  value={g}
                  onChange={formik.handleChange}
                  checked={formik.values.gender === g}
                />
                {g}
              </label>
            ))}
          </div>
          {formik.touched.gender && formik.errors.gender && (
            <p className="text-red-500 text-sm">{formik.errors.gender}</p>
          )}
        </div>

        {/* Country */}
        <div>
          <label className={`block mb-1 ${labelClass}`}>Country</label>
          <select
            name="country"
            value={formik.values.country}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            className={inputClass}
          >
            <option value="">Select Country</option>
            {countries.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
          {formik.touched.country && formik.errors.country && (
            <p className="text-red-500 text-sm">{formik.errors.country}</p>
          )}
        </div>

        {/* Terms */}
        <div className={`flex items-center gap-2 ${labelClass}`}>
          <input
            type="checkbox"
            name="terms"
            onChange={formik.handleChange}
            checked={formik.values.terms}
          />
          <label>I accept the terms and conditions</label>
        </div>
        {formik.touched.terms && formik.errors.terms && (
          <p className="text-red-500 text-sm">{formik.errors.terms}</p>
        )}

        {/* Submit */}
        <button
          type="submit"
          className="w-full bg-green-600 text-white py-2 rounded hover:bg-green-700 transition"
        >
          Submit
        </button>
      </form>
    </div>
  );
};

export default ManualFormicForm;

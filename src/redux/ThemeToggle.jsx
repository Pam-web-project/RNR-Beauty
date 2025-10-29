import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { toggleTheme } from "../redux/themeSlice";

function ThemeToggle() {
  const darkMode = useSelector((state) => state.theme.darkmode); // get the darkmode state from the store
  const dispatch = useDispatch(); //allow us to trigger the theme

  const themeStyle = darkMode
    ? "bg-gray-900 text-white"
    : "bg-gray-100 text-gray-900";

  return (
    <div
      className={`min-h-screen flex flex-col items-center justify-center transition-all duration-300 ${themeStyle}`}
    >
      <h1 className="text-4xl font-bold mb-6">
        {darkMode ? "Dark Mode 🌙" : "Light Mode 🌞"}
      </h1>
      <button
        className="px-6 py-3 rounded-xl text-white font-medium bg-green-600 hover:bg-green-700 transition-all duration-200 shadow-lg"
        onClick={() => dispatch(toggleTheme())}
      >
        Toggle Theme
      </button>
    </div>
  );
}

export default ThemeToggle;

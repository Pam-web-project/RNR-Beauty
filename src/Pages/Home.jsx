// import React from "react";

// function Home() {
//   return (
//     <div>
//       <img
//         src="https://cdn.pixabay.com/photo/2016/11/22/21/57/apparel-1850804_1280.jpg"
//         alt="Apparel"
//         style={{
//           width: "100%",
//           height: "100vh",
//           objectFit: "cover",
//           filter: "blur(2px)",
//         }}
//       />

//       <div className=" absolute top-1/4 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-orange-900 text-5xl md:text-6xl font-extrabold tracking-wide  px-6 py-4 rounded-l">
//         RNR Inner Beauty&Co.
//       </div>

//       <div className="absolute top-2/6 text-3xl left-2/5 font-bold font-sans text-slate">
//         "Your Journey to Radiant Skin Starts Here."
//       </div>

//       <div className="absolute top-3/5 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-amber-100 bg-opacity-10 p-6 rounded-2xl shadow-xl max-w-xl text-center">
//         <p className="text-2xl font-semibold text-pink-700 mb-4">
//           ✨ Welcome to <span className="text-pink-700">RNR Beauty💄💄</span>
//         </p>
//         <p className="text-gray-700 font-bold text-base leading-relaxed">
//           Your personal beauty companion! Discover a world of skincare, makeup,
//           and wellness products tailored just for you. Whether you're looking to
//           enhance your natural glow or experiment with bold new looks, our app
//           makes it simple, fun, and effortless.
//           <br />
//           <br />
//           Browse top-rated products, read trusted reviews, and get personalized
//           beauty tips based on your skin type and style. With RadiantGlow,
//           beauty is more than a routine — it’s a lifestyle. 🌸💄
//         </p>
//       </div>
//     </div>
//   );
// }

// export default Home;
// ---------------------------------------------

import React from "react";
import image1 from "../../public/image1.jpg";

function Home() {
  return (
    <div className="relative w-full h-screen overflow-hidden">
      {/* Background Image */}
      <img
        src={image1}
        alt="Apparel"
        className="w-full h-full object-cover filter brightness-75"
      />

      {/* Overlay Content */}
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4">
        <h1 className="text-white text-4xl md:text-6xl font-extrabold tracking-widest drop-shadow-lg animate-fade-in-up">
          RNR Inner Beauty & Co.
        </h1>

        <p className="mt-4 text-orange-100 text-lg md:text-2xl font-medium italic animate-fade-in-up delay-300">
          "Your Journey to Radiant Skin Starts Here."
        </p>

        <div className="mt-10 bg-white/20 backdrop-blur-md p-6 rounded-2xl shadow-2xl max-w-2xl animate-fade-in-up delay-500">
          <p className="text-pink-200 text-xl md:text-2xl font-bold mb-3">
            ✨ Welcome to <span className="text-pink-400">RNR Beauty 💄</span>
          </p>
          <p className="text-white text-base md:text-lg leading-relaxed">
            Your personal beauty companion! Discover skincare, makeup, and
            wellness products tailored just for you. Whether you're enhancing
            your glow or exploring bold looks, our app makes it fun and
            effortless.
            <br />
            <br />
            Browse top-rated products, read reviews, and get personalized tips
            based on your skin type and style. With RNR, beauty is a lifestyle.
            🌸💄
          </p>
        </div>

        <button className="mt-6 px-6 py-3 text-white font-semibold bg-pink-500 hover:bg-pink-600 rounded-full shadow-lg transition-all duration-300 animate-bounce">
          Explore Now
        </button>
      </div>
    </div>
  );
}

export default Home;

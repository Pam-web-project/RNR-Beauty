// import React from "react";

// const AboutDetails = () => {
//   return (
//     <div className="min-h-screen flex items-center justify-center bg-pink-50 p-10">
//       <div className="max-w-3xl bg-white/30 rounded-2xl shadow-xl p-8 text-center space-y-6">
//         <h1 className="text-4xl font-extrabold text-rose-600">
//           Welcome to RNR Beauty&Co. 🌸
//         </h1>
//         <p className="text-lg text-gray-700 leading-relaxed">
//           At <span className="font-semibold text-rose-500">RNR Beauty&Co</span>,
//           we believe that beauty is not just skin deep— it's a form of
//           self-care, confidence, and expression. Our mission is to empower you
//           with skincare products that nourish your natural glow and celebrate
//           your uniqueness.
//         </p>
//         <p className="text-lg text-gray-700 leading-relaxed">
//           Whether you’re embracing a minimalist routine or experimenting with
//           new trends, we’ve got something for everyone. With ingredients sourced
//           responsibly and products tested for all skin types, we’re here to make
//           your beauty journey effortless and joyful.
//         </p>
//         <p className="text-lg font-medium text-rose-400">
//           ✨ Your skin deserves love. Your routine deserves RadiantGlow. ✨
//         </p>
//       </div>
//     </div>
//   );
// };

// export default AboutDetails;

import React from "react";

const products = [
  {
    name: "Glow Serum",
    desc: "Boosts hydration & gives natural glow",
    image:
      "https://media.istockphoto.com/id/1336084356/photo/flat-lay-of-cosmetics-serum-and-and-laboratory-glassware-with-fresh-leaves-of-aloe-vera-on.jpg?s=612x612&w=0&k=20&c=ALZtmFIjpGJzytqZcwdGGe9NuoZ9ydbwOVXFkxqLr_s= ",
  },
  {
    name: "Hydra Cleanser",
    desc: "Gently cleanses without drying",
    image:
      "https://cdn.pixabay.com/photo/2023/10/04/12/23/cream-8293579_1280.jpg ",
  },
  {
    name: "Rose Mist",
    desc: "Refreshing toner for all skin types",
    image:
      "https://media.istockphoto.com/id/1385684824/photo/glass-bottle-cosmetics-with-organic-aroma-oil-for-beauty-or-skin-care-on-green-background.jpg?s=612x612&w=0&k=20&c=NL0bYQoG3Mpe_e_ewSXF54iNB4_NxgPY2OoOSFAaehs=",
  },
];

const AboutDetails = () => {
  return (
    <div
      className="min-h-screen bg-cover bg-center flex flex-col items-center justify-center p-10"
      style={{
        backgroundImage:
          "url('https://media.istockphoto.com/id/1448655692/photo/elegant-and-luxury-interior-design-of-beauty-cosmetic-shop-with-wooden-and-gold-shelf-pastel.jpg?s=612x612&w=0&k=20&c=FcS8sQBP9EVDnoap6RV-YM_LDKLPytcKbIXjlOirWRU=')",
      }}
    >
      <div className="max-w-4xl bg-white/30 backdrop-blur-md rounded-2xl shadow-xl p-8 text-center space-y-6 mb-10">
        <h1 className="text-4xl font-extrabold text-rose-600">
          Welcome to RNR Beauty&Co. 🌸
        </h1>
        <p className="text-lg text-gray-800 leading-relaxed">
          At <span className="font-semibold text-rose-500">RNR Beauty&Co</span>,
          we believe that beauty is not just skin deep—it's a form of self-care,
          confidence, and expression. Our mission is to empower you with
          skincare products that nourish your natural glow and celebrate your
          uniqueness.
        </p>
        <p className="text-lg text-gray-800 leading-relaxed">
          Whether you’re embracing a minimalist routine or experimenting with
          new trends, we’ve got something for everyone. With ingredients sourced
          responsibly and products tested for all skin types, we’re here to make
          your beauty journey effortless and joyful.
        </p>
        <p className="text-lg font-medium text-rose-400">
          ✨ Your skin deserves love. Your routine deserves RadiantGlow. ✨
        </p>
      </div>

      {/* Cards Section */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 max-w-6xl">
        {products.map((item, index) => (
          <div
            key={index}
            className="bg-white rounded-2xl shadow-lg overflow-hidden transform transition hover:scale-105"
          >
            <img
              src={item.image}
              alt={item.name}
              className="w-full h-56 object-cover"
            />
            <div className="p-4 space-y-2 text-left">
              <h2 className="text-xl font-semibold text-rose-600">
                {item.name}
              </h2>
              <p className="text-gray-700 text-sm">{item.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AboutDetails;

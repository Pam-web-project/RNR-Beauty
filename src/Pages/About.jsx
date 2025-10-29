// import React from "react";
// import ManualFormicForm from "../FORM/ManualFormicForm";
// //import aboutimage1 from "../../public/aboutimage1.avif";

// function About() {
//   return (
//     <div
//       className="bg-cover bg-center min-h-screen flex items-center justify-center"
//       style={{
//         backgroundImage:
//           "url('https://media.istockphoto.com/id/1481820376/photo/conceptualize-your-skin-care-brand-with-this-beautifully-styled-flat-lay-top-view-featuring.jpg?s=612x612&w=0&k=20&c=nxsmGpZV3i5bx1GSXD_grjucnZ3AX_KBFU0oCjeE8Ps=')", // Replace with your image URL
//       }}
//     >
//       <div className=" flex items-center justify-center">
//         {/* <h1>This is About page</h1> */}
//         <ManualFormicForm />
//       </div>
//     </div>
//   );
// }

// export default About;

import React from "react";
import ManualFormicForm from "../FORM/ManualFormicForm";
import aboutimage1 from "../../public/aboutimage1.avif";
function About() {
  return (
    <div className="relative w-full min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <img
        //src="https://cdn.pixabay.com/photo/2016/11/22/21/57/apparel-1850804_1280.jpg" // If hosted yourself; else use direct link from Pixabay/Unsplash
        src={aboutimage1} // replace with image above
        alt="Soft pink skincare background"
        className="absolute inset-0 w-full h-full object-cover filter brightness-75"
      />

      {/* Overlay Form Container */}

      <div className="absolute flex items-center justify-center">
        {/* <h1>This is About page</h1> */}
        <ManualFormicForm />
      </div>
    </div>
  );
}

export default About;

import React from "react";
import contimg from "../../assets/my_photo_2.png";
import SplitText from "../../components/SplitText.jsx";

const handleAnimationComplete = () => {
  console.log("All letters have animated!");
};

const Content = () => {
  return (
    <div className="mx-auto flex flex-col lg:flex-row items-center justify-between w-full px-4  gap-10 text-white relative">

      {/* LEFT: Image + Text Overlay */}
      <div className="w-full lg:w-1/2 flex justify-center relative">

        {/* IMAGE */}
        <div
          className="w-full  h-[350px] sm:h-[380px] md:h-[420px] lg:h-[450px] rounded-xl shadow-lg  bg-center bg-cover transition-all duration-500 ease-out"
          style={{ backgroundImage: `url(${contimg})` }}
        ></div>

        {/* SplitText ON TOP of image */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <SplitText
            text="Hi, I'm Amarrish MS — a Software Engineer specializing in full-stack web development and modern UI."
            className="text-2xl md:text-2xl font-semibold text-white text-center drop-shadow-lg italic px-4 bg-white/20 mx-4"
            delay={50}
            duration={0.6}
            ease="power3.out"
            splitType="chars"
            from={{ opacity: 0, y: 40 }}
            to={{ opacity: 1, y: 0 }}
            threshold={0.1}
            rootMargin="-100px"
            onLetterAnimationComplete={handleAnimationComplete}
          />
        </div>
      </div>

      {/* RIGHT: TEXT CONTENT */}
      <div className="w-full lg:w-1/2 text-left space-y-4">
        <h2 className="text-3xl font-bold underline">Software Engineer</h2>

        <p className="text-gray-300 leading-7">
          I’m a passionate MERN Stack Developer with a strong focus on building
          scalable and user-friendly web applications.
        </p>

        <p className="text-gray-300 leading-7">
          I work with React, Node.js, Express, MongoDB, TailwindCSS, and API
          integrations.
        </p>

        <p className="text-gray-400">
          Outside of coding, I enjoy travel, photography, and exploring new
          technologies.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
          {[
            "✔ MERN Stack Developer",
            "✔ Real-time Web Apps (Socket.IO)",
            "✔ API Development & Authentication",
            "✔ Clean UI + Modern React",
          ].map((item) => (
            <div
              key={item}
              className="p-4 rounded-lg bg-white/10 backdrop-blur-md border cursor-pointer border-purple-500"
            >
              {item}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Content;

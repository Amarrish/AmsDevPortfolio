import React from "react";
import Header from "@/components/Header/Header";
import Home from "@/components/Home/Home";
import Beams from "../components/Beams";

const Portfolio = () => {
  return (
    <div className="relative w-full min-h-screen overflow-hidden">

      {/* Background Animation - auto height */}
      <div className="absolute inset-0 -z-10 pointer-events-none">
        <Beams
          beamWidth={2}
          beamHeight={25}
          beamNumber={12}
          lightColor="#ffffff"
          speed={2}
          noiseIntensity={0}
          scale={0.2}
          rotation={70}
          style={{ width: "100%", height: "100%" }}
        />
      </div>

      {/* MAIN CONTENT inside animation */}
      <div className="relative z-10 scroll-smooth transform-gpu">
        <Header />
        <Home />
      </div>
    </div>
  );
};

export default Portfolio;

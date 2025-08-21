// src/sections/HeroSection.jsx
import React from 'react';
import { TypeAnimation } from 'react-type-animation';
import AnimatedOnScroll from '../components/AnimatedOnScroll';
import Tilt from 'react-parallax-tilt';

function HeroSection({ profilePic, handleScrollTo, yourName, theme }) {
  return (
    <section id="profile" className="min-h-screen flex items-center justify-center p-8 relative">
      <AnimatedOnScroll animation="fade-in" delay={0.2} threshold={0.1} className="w-full">
        
        <Tilt
          tiltMaxAngleX={8}
          tiltMaxAngleY={8}
          scale={1.02}
          transitionSpeed={400}
          glareEnable={true}
          glareColor={theme === "dark" ? "rgba(59,130,246,0.3)" : "rgba(0,0,0,0.1)"}
          glareMaxOpacity={0.3}
          className="w-full"
        >
          <div
            className={`text-center p-8 md:p-12 rounded-lg shadow-2xl backdrop-blur-sm border transition-all duration-500
              ${theme === "dark"
                ? "bg-black bg-opacity-40 border-blue-800 border-opacity-30 hover:shadow-[0_0_40px_rgba(59,130,246,0.6)]"
                : "bg-white border-gray-200 hover:shadow-[0_0_35px_rgba(0,0,0,0.15)]"
              }`}
          >
            {/* PROFILE IMAGE */}
            <img
              src={profilePic}
              alt="Your Profile"
              className={`w-32 h-32 md:w-40 md:h-40 rounded-full mx-auto mb-6 border-4 object-cover shadow-lg transform transition-all duration-300 
                ${theme === "dark"
                  ? "border-blue-400 hover:shadow-[0_0_30px_rgba(59,130,246,0.8)]"
                  : "border-gray-300 hover:shadow-[0_0_25px_rgba(0,0,0,0.2)]"
                } hover:scale-110`}
            />

            {/* HEADING */}
            <h1
              className={`text-4xl md:text-6xl font-extrabold mb-4 animate-bounce-subtle
                ${theme === "dark" ? "text-white" : "text-gray-900"}`}
            >
              Hi, I'm{" "}
              <span className={theme === "dark" ? "text-blue-400" : "text-blue-600"}>
                {yourName}
              </span>.
            </h1>

            {/* TYPE ANIMATION */}
            <p
              className={`text-xl md:text-3xl font-light mb-8 h-20 flex items-center justify-center
                ${theme === "dark" ? "text-gray-200" : "text-gray-700"}`}
            >
              A passionate&nbsp;
              <TypeAnimation
                sequence={[
                  "React Developer", 1500,
                  "Frontend Engineer", 1500,
                  "UI/UX Enthusiast", 1500,
                  "Problem Solver", 1500,
                ]}
                wrapper="span"
                speed={50}
                repeat={Infinity}
                className={`font-semibold ${
                  theme === "dark" ? "text-blue-300" : "text-blue-600"
                }`}
              />
            </p>

            {/* CTA BUTTON */}
            <button
              onClick={() => handleScrollTo("projects")}
              className={`font-bold py-3 px-8 rounded-full shadow-lg border text-lg transform transition-all duration-300 hover:scale-110
                ${theme === "dark"
                  ? "bg-blue-600 hover:bg-blue-700 text-white border-blue-500 hover:shadow-[0_0_25px_rgba(59,130,246,0.8)]"
                  : "bg-blue-500 hover:bg-blue-600 text-white border-blue-400 hover:shadow-[0_0_20px_rgba(0,0,0,0.2)]"
                }`}
            >
              View My Work
            </button>
          </div>
        </Tilt>
      </AnimatedOnScroll>
    </section>
  );
}

export default HeroSection;

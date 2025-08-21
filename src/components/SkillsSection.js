// src/sections/SkillsSection.jsx
import React from 'react';
import Tilt from 'react-parallax-tilt';
import AnimatedOnScroll from '../components/AnimatedOnScroll';

function SkillsSection({ skillsData, theme }) {
  return (
    <section
      id="skills"
      className="py-20 px-8 md:px-16 lg:px-24 bg-transparent bg-opacity-90 relative z-10"
    >
      <div className="container mx-auto">
        <h2
          className={`text-4xl font-bold text-center mb-12 relative 
            after:block after:w-20 after:h-1 after:mx-auto after:mt-4 after:rounded-full
            ${theme === "dark" 
              ? "text-white after:bg-blue-500" 
              : "text-gray-900 after:bg-blue-600"}`}
        >
          My Skills
        </h2>

        {/* 👇 added items-stretch so all children match height */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-stretch">
          {skillsData.map((category, index) => (
            <AnimatedOnScroll
              key={index}
              animation="fade-in-up"
              delay={index * 0.1}
              threshold={0.2}
              className="w-full h-full"
            >
              <Tilt
                tiltMaxAngleX={8}
                tiltMaxAngleY={8}
                scale={1.03}
                transitionSpeed={400}
                glareEnable={true}
                glareColor={theme === "dark" ? "rgba(59,130,246,0.25)" : "rgba(0,0,0,0.1)"}
                glareMaxOpacity={0.25}
                className="w-full h-full"
              >
                <div
                  className={`group p-8 rounded-lg border flex flex-col justify-between h-full 
                    transition-all duration-500 transform-gpu
                    ${theme === "dark"
                      ? "bg-gray-800/40 text-gray-200 border-gray-600 shadow-[0_4px_20px_rgba(0,0,0,0.6)] hover:shadow-[0_8px_40px_rgba(59,130,246,0.6)]"
                      : "bg-white text-gray-800 border-gray-200 shadow-[0_4px_20px_rgba(0,0,0,0.1)] hover:shadow-[0_8px_30px_rgba(0,0,0,0.2)]"
                    }`}
                >
                  <h3
                    className={`text-2xl font-semibold mb-4 transition duration-300
                      ${theme === "dark"
                        ? "text-blue-400 group-hover:text-blue-300 group-hover:drop-shadow-[0_0_12px_#3b82f6]"
                        : "text-blue-600 group-hover:text-blue-500 group-hover:drop-shadow-[0_0_6px_#3b82f6]"
                      }`}
                  >
                    {category.category}
                  </h3>

                  <ul className="space-y-3 flex-grow">
                    {category.skills.map((skill, i) => (
                      <li
                        key={i}
                        className={`flex items-center text-lg transition duration-300
                          ${theme === "dark" ? "text-gray-200" : "text-gray-700"}`}
                      >
                        <span className="mr-3 hover:drop-shadow-[0_0_10px_currentColor]">
                          {skill.icon}
                        </span>
                        {skill.name}
                      </li>
                    ))}
                  </ul>
                </div>
              </Tilt>
            </AnimatedOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}

export default SkillsSection;

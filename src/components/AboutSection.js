// src/sections/AboutSection.jsx
import React from 'react';
import AnimatedOnScroll from '../components/AnimatedOnScroll';
import Tilt from 'react-parallax-tilt';

function AboutSection({ yourName, yourResumePdfLink, theme }) {
  return (
    <section
      id="about"
      className="py-20 px-8 md:px-16 lg:px-24 bg-transparent bg-opacity-90 relative z-10"
    >
      <div className="container mx-auto">
        <AnimatedOnScroll
          animation="fade-in-up"
          threshold={0.2}
          className="w-full"
        >
          <h2
            className={`text-4xl font-bold text-center mb-12 relative after:block after:w-20 after:h-1 after:mx-auto after:mt-4 after:rounded-full
              ${theme === "dark"
                ? "text-white after:bg-blue-500"
                : "text-gray-900 after:bg-blue-600"}`}
          >
            About Me
          </h2>

          <Tilt
            tiltMaxAngleX={8}
            tiltMaxAngleY={8}
            scale={1.02}
            transitionSpeed={400}
            glareEnable={true}
            glareColor={theme === "dark" ? "rgba(59,130,246,0.25)" : "rgba(0,0,0,0.1)"}
            glareMaxOpacity={0.25}
            className="w-full"
          >
            <div
              className={`max-w-3xl mx-auto p-8 rounded-lg border leading-relaxed transition-all duration-500
                ${theme === "dark"
                  ? "bg-gray-800/40 text-gray-200 border-gray-700 shadow-[0_4px_20px_rgba(0,0,0,0.5)] hover:shadow-[0_8px_40px_rgba(59,130,246,0.6)]"
                  : "bg-white text-gray-800 border-gray-200 shadow-[0_4px_20px_rgba(0,0,0,0.1)] hover:shadow-[0_8px_30px_rgba(0,0,0,0.2)]"
                }`}
            >
              <p className="mb-4 text-lg">
                Hello! I'm{" "}
                <span className={theme === "dark" ? "font-semibold text-blue-400" : "font-semibold text-blue-600"}>
                  {yourName}
                </span>,a passionate MERN Stack Developer with a solid grasp of Data Structures and Algorithms (DSA) in C++. I
                love creating clean, responsive web applications and solving problems through code. As a quick learner, Iʼm
                excited to apply my skills, grow, and contribute to meaningful projects in a dynamic environment.
              </p>

              {/* <p className="mb-4 text-lg">
                 Iʼm a passionate MERN Stack Developer with a solid grasp of Data Structures and Algorithms (DSA) in C++. I 
love creating clean, responsive web applications and solving problems through code. As a quick learner, Iʼm 
excited to apply my skills, grow, and contribute to meaningful projects in a dynamic environment.
              </p> */}
              {/* <h3
                className={`text-2xl font-semibold mb-3 mt-6
                  ${theme === "dark" ? "text-blue-400" : "text-blue-600"}`}
              >
                My Approach:
              </h3>
              <ul className="list-disc list-inside space-y-2 mb-4 text-lg">
                <li>
                  <span className="font-semibold">Clean Code:</span> Writing maintainable, readable, and well-documented code.
                </li>
                <li>
                  <span className="font-semibold">User Experience (UX):</span> I prioritize creating intuitive and delightful experiences.
                </li>
                <li>
                  <span className="font-semibold">Performance Optimization:</span> Ensuring apps are fast and responsive.
                </li>
                <li>
                  <span className="font-semibold">Continuous Learning:</span> Always eager to embrace new tools and practices.
                </li>
              </ul>

              <p className="text-lg">
                I'm always open to new challenges and collaborations. Let's build something amazing together!
              </p> */}


              <div className={`mt-8 pt-6 border-t ${theme === "dark" ? "border-gray-700" : "border-gray-200"}`}>
                <h3
                  className={`text-2xl font-semibold mb-3
                    ${theme === "dark" ? "text-blue-400" : "text-blue-600"}`}
                >
                  Professional Documents:
                </h3>
                <div className="flex flex-col md:flex-row md:space-x-4 space-y-4 md:space-y-0 mt-4">
                  <a
                    href={yourResumePdfLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`flex-1 px-6 py-3 rounded-lg flex items-center justify-center space-x-3 shadow-md transform hover:scale-105 transition-all duration-300 border
                      ${theme === "dark"
                        ? "bg-blue-600 text-white border-blue-500 hover:bg-blue-700 hover:shadow-[0_0_25px_rgba(59,130,246,0.8)]"
                        : "bg-blue-500 text-white border-blue-400 hover:bg-blue-600 hover:shadow-[0_0_20px_rgba(0,0,0,0.2)]"
                      }`}
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-6 w-6"
                      viewBox="0 0 20 20"
                      fill="currentColor"
                    >
                      <path
                        fillRule="evenodd"
                        d="M6 2a2 2 0 00-2 2v12a2 2 0 002 2h8a2 2 0 002-2V7.414A2 2 0 0015.414 6L12 2.586A2 2 0 0010.586 2H6zm5 6a1 1 0 10-2 0v2.586l-1.293-1.293a1 1 0 00-1.414 1.414l3 3a1 1 0 001.414 0l3-3a1 1 0 00-1.414-1.414L11 10.586V8z"
                        clipRule="evenodd"
                      />
                    </svg>
                    <span>Download My Résumé</span>
                  </a>
                </div>
              </div>
            </div>
          </Tilt>
        </AnimatedOnScroll>
      </div>
    </section>
  );
}

export default AboutSection;

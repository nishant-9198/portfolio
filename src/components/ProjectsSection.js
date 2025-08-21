// src/sections/ProjectsSection.jsx
import React from 'react';
import AnimatedOnScroll from '../components/AnimatedOnScroll';

function ProjectsSection({ portfolioProjects, theme }) {
  return (
    <section
      id="projects"
      className="py-20 px-8 md:px-16 lg:px-24 bg-transparent bg-opacity-90 relative z-10"
    >
      <div className="container mx-auto">
        {/* Section Heading */}
        <h2
          className={`text-4xl font-bold text-center mb-12 relative after:block after:w-20 after:h-1 after:mx-auto after:mt-4 after:rounded-full
            ${theme === "dark"
              ? "text-white after:bg-blue-500"
              : "text-gray-900 after:bg-blue-600"}`}
        >
          My Projects
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {portfolioProjects.map((project, index) => (
            <AnimatedOnScroll
              key={project.id}
              animation="fade-in-up"
              delay={index * 0.1}
              threshold={0.2}
              className="w-full"
            >
              {/* Project Card */}
              <div
                className={`rounded-lg overflow-hidden transform transition-all duration-300
                  ${theme === "dark"
                    ? "bg-gray-800 shadow-[0_4px_20px_rgba(0,0,0,0.6)] hover:scale-105 hover:shadow-[0_8px_40px_rgba(59,130,246,0.6)]"
                    : "bg-white shadow-[0_4px_20px_rgba(0,0,0,0.1)] hover:scale-105 hover:shadow-[0_8px_30px_rgba(0,0,0,0.15)]"
                  }`}
              >
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-56 object-cover"
                />

                <div className="p-6">
                  <h3
                    className={`text-2xl font-semibold mb-3
                      ${theme === "dark"
                        ? "text-blue-400"
                        : "text-blue-600"}`}
                  >
                    {project.title}
                  </h3>

                  <p
                    className={`mb-4 line-clamp-3
                      ${theme === "dark"
                        ? "text-gray-300"
                        : "text-gray-700"}`}
                  >
                    {project.description}
                  </p>

                  {/* Technologies */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className={`text-sm px-3 py-1 rounded-full
                          ${theme === "dark"
                            ? "bg-blue-700 text-blue-100"
                            : "bg-blue-100 text-blue-700 border border-blue-300"}`}
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Links */}
                  <div className="flex justify-between items-center mt-6">
                    {project.demoLink && (
                      <a
                        href={project.demoLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`font-semibold py-2 px-5 rounded-full flex items-center space-x-2 transition-colors duration-300 border
                          ${theme === "dark"
                            ? "bg-blue-600 hover:bg-blue-700 text-white border-blue-500"
                            : "bg-blue-600 hover:bg-blue-700 text-white border-blue-500"}`}
                      >
                        {/* External Link Icon */}
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M12.586 4.586a2 2 0 112.828 2.828l-3.232 3.232a1 1 0 01-1.414-1.414l3.232-3.232a.5.5 0 00-.707-.707l-3.232 3.232a1 1 0 11-1.414-1.414l3.232-3.232a2 2 0 012.828 0z" clipRule="evenodd" />
                          <path fillRule="evenodd" d="M3.586 15.414a2 2 0 112.828-2.828l3.232-3.232a1 1 0 111.414 1.414L7.828 14.414a.5.5 0 00.707.707l3.232-3.232a1 1 0 111.414 1.414l-3.232 3.232a2 2 0 01-2.828 0z" clipRule="evenodd" />
                        </svg>
                        <span>Demo</span>
                      </a>
                    )}

                    {project.githubLink && (
                      <a
                        href={project.githubLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`font-semibold py-2 px-5 rounded-full flex items-center space-x-2 transition-colors duration-300 border
                          ${theme === "dark"
                            ? "bg-gray-700 hover:bg-gray-600 text-white border-gray-600"
                            : "bg-gray-200 hover:bg-gray-300 text-gray-900 border-gray-300"}`}
                      >
                        {/* GitHub Icon */}
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                          <path fillRule="evenodd" d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.6.111.82-.25.82-.553 0-.272-.009-1.002-.015-1.979-3.337.724-4.042-1.61-4.042-1.61-.542-1.373-1.322-1.743-1.322-1.743-1.087-.745.084-.73.084-.73 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.31.468-2.381 1.236-3.221-.124-.303-.535-1.524.118-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.046.138 3.003.404 2.292-1.552 3.3-.846 3.3-.846.653 1.653.242 2.874.118 3.176.77.84 1.236 1.911 1.236 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222 0 1.604-.015 2.895-.015 3.284 0 .307.218.667.828.553 4.769-1.587 8.204-6.085 8.204-11.387C24 5.373 18.627 0 12 0z" clipRule="evenodd" />
                        </svg>
                        <span>GitHub</span>
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </AnimatedOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}

export default ProjectsSection;

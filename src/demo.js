import React, { useCallback, useMemo } from 'react';
import Particles from 'react-tsparticles';
import { loadSlim } from 'tsparticles-slim'; // This module is correctly named, just needed installation
import { TypeAnimation } from 'react-type-animation'; // CORRECTED: Changed 'type-animation' to 'react-type-animation'

// --- ASSETS ---
// Place these images in your src/assets folder
// Example placeholder images
import profilePic from './assets/profile.jpg'; // Your actual profile picture
import projectPlaceholder1 from './assets/project1.png'; // Screenshot for project 1
import projectPlaceholder2 from './assets/project2.png'; // Screenshot for project 2
import projectPlaceholder3 from './assets/project3.png'; // Screenshot for project 3

// --- DATA ---
// Your project data
const portfolioProjects = [
  {
    id: 'ecommerce-platform',
    title: 'E-commerce Platform',
    technologies: ['React', 'Next.js', 'Node.js', 'MongoDB', 'Stripe', 'Tailwind CSS'],
    description: 'A full-stack e-commerce solution with user authentication, product catalog, shopping cart, and secure payment processing. Features include an admin panel for product management and order tracking.',
    demoLink: 'https://ecommerce-demo.vercel.app', // Replace with your actual demo link
    githubLink: 'https://github.com/your-username/ecommerce-platform', // Replace with your actual GitHub link
    image: projectPlaceholder1,
  },
  {
    id: 'interactive-dashboard',
    title: 'Interactive Dashboard',
    technologies: ['React', 'D3.js', 'Redux Toolkit', 'Material-UI'],
    description: 'A data visualization dashboard displaying real-time analytics. Features interactive charts, filterable data, and customizable widgets. Optimized for performance with large datasets.',
    demoLink: 'https://dashboard-demo.netlify.app', // Replace with your actual demo link
    githubLink: 'https://github.com/your-username/interactive-dashboard', // Replace with your actual GitHub link
    image: projectPlaceholder2,
  },
  {
    id: 'task-manager-app',
    title: 'Task Manager App',
    technologies: ['Vue.js', 'Firebase', 'Vuetify', 'Tailwind CSS'],
    description: 'A simple, intuitive task management application with real-time syncing, drag-and-drop reordering, and user authentication. Built with a focus on clean UI/UX.',
    demoLink: 'https://task-manager-demo.firebaseapp.com', // Replace with your actual demo link
    githubLink: 'https://github.com/your-username/task-manager-app', // Replace with your actual GitHub link
    image: projectPlaceholder3,
  },
  // Add more projects here
];

// Your skills data
const skillsData = [
  {
    category: 'Frontend Development',
    skills: [
      'React.js (Hooks, Context API, Redux Toolkit)',
      'JavaScript (ES6+) / TypeScript',
      'HTML5 / CSS3 (Tailwind CSS, Styled Components)',
      'Responsive Design',
      'UI/UX Principles',
    ],
  },
  {
    category: 'Backend Development',
    skills: [
      'Node.js / Express.js',
      'Python (Flask, Django)',
      'RESTful APIs',
      'Firebase (Firestore, Authentication)',
      'MongoDB / PostgreSQL',
    ],
  },
  {
    category: 'Tools & Other',
    skills: [
      'Git / GitHub',
      'Webpack / Vite',
      'VS Code',
      'Agile Methodologies',
      'Problem Solving',
      'Cloud Deployment (Vercel, Netlify)',
    ],
  },
];

// --- APP COMPONENT ---
function App() {
  const handleScrollTo = (id) => {
    document.getElementById(id).scrollIntoView({ behavior: 'smooth' });
  };

  // Particles.js setup
  const particlesInit = useCallback(async (engine) => {
    await loadSlim(engine);
  }, []);

  const particlesLoaded = useCallback(async (container) => {
    // console.log("Particles container loaded", container);
  }, []);

  const particlesOptions = useMemo(
    () => ({
      fpsLimit: 60,
      interactivity: {
        events: {
          onClick: {
            enable: true,
            mode: 'push',
          },
          onHover: {
            enable: true,
            mode: 'repulse',
          },
          resize: true,
        },
        modes: {
          push: {
            quantity: 4,
          },
          repulse: {
            distance: 100,
            duration: 0.4,
          },
        },
      },
      particles: {
        color: {
          value: '#ffffff', // White particles
        },
        links: {
          color: '#ffffff', // White links
          distance: 150,
          enable: true,
          opacity: 0.5,
          width: 1,
        },
        collisions: {
          enable: true,
        },
        move: {
          direction: 'none',
          enable: true,
          outModes: {
            default: 'bounce',
          },
          random: false,
          speed: 1,
          straight: false,
        },
        number: {
          density: {
            enable: true,
            area: 800,
          },
          value: 80,
        },
        opacity: {
          value: 0.5,
        },
        shape: {
          type: 'circle',
        },
        size: {
          value: { min: 1, max: 5 },
        },
      },
      detectRetina: true,
    }),
    [],
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-indigo-900 text-gray-100 font-inter relative overflow-hidden">
      {/* Particles Background */}
      <Particles
        id="tsparticles"
        init={particlesInit}
        loaded={particlesLoaded}
        options={particlesOptions}
        className="absolute inset-0 z-0" // Ensure particles are in the background
      />

      {/* Navigation Bar */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-gray-900 bg-opacity-70 backdrop-blur-md shadow-lg py-4 px-6 md:px-12 transition-all duration-300 ease-in-out">
        <div className="container mx-auto flex justify-between items-center">
          <a href="#profile" className="text-xl font-bold text-white hover:text-blue-400 transition-colors">YourName</a>
          <div className="flex space-x-6">
            <button onClick={() => handleScrollTo('profile')} className="text-gray-300 hover:text-blue-400 transition-colors hidden md:block">Profile</button>
            <button onClick={() => handleScrollTo('about')} className="text-gray-300 hover:text-blue-400 transition-colors hidden md:block">About</button>
            <button onClick={() => handleScrollTo('skills')} className="text-gray-300 hover:text-blue-400 transition-colors hidden md:block">Skills</button>
            <button onClick={() => handleScrollTo('projects')} className="text-gray-300 hover:text-blue-400 transition-colors hidden md:block">Projects</button>
            <button onClick={() => handleScrollTo('contact')} className="text-gray-300 hover:text-blue-400 transition-colors hidden md:block">Contact</button>
          </div>
          {/* Mobile Menu Button (Optional: Implement a slide-out menu for full functionality) */}
          <div className="md:hidden">
            <button className="text-white focus:outline-none">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16m-7 6h7"></path></svg>
            </button>
          </div>
        </div>
      </nav>

      <main className="relative z-10 pt-20"> {/* Padding to account for fixed navbar, z-10 to be above particles */}

        {/* Profile Section (Hero) */}
        <section id="profile" className="min-h-screen flex items-center justify-center p-8 relative">
          <div className="text-center bg-black bg-opacity-40 p-8 md:p-12 rounded-lg shadow-2xl backdrop-blur-sm animate-fadeIn border border-blue-800 border-opacity-30">
            <img src={profilePic} alt="Your Profile" className="w-32 h-32 md:w-40 md:h-40 rounded-full mx-auto mb-6 border-4 border-blue-400 object-cover shadow-lg transform hover:scale-105 transition-transform duration-300" />
            <h1 className="text-4xl md:text-6xl font-extrabold text-white mb-4 animate-bounce-subtle">
              Hi, I'm <span className="text-blue-400">Your Name</span>.
            </h1>
            <p className="text-xl md:text-3xl font-light text-gray-200 mb-8 h-20 flex items-center justify-center">
              A passionate&nbsp;
              <TypeAnimation
                sequence={[
                  'React Developer', 1500,
                  'Frontend Engineer', 1500,
                  'UI/UX Enthusiast', 1500,
                  'Problem Solver', 1500,
                ]}
                wrapper="span"
                speed={50}
                repeat={Infinity}
                className="font-semibold text-blue-300"
              />
            </p>
            <button onClick={() => handleScrollTo('projects')} className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-full shadow-lg transform hover:scale-105 transition-transform duration-300 text-lg border border-blue-500">
              View My Work
            </button>
          </div>
        </section>

        {/* About Section (Moved up as requested) */}
        <section id="about" className="py-20 px-8 md:px-16 lg:px-24 bg-gray-900 bg-opacity-90 relative z-10">
          <div className="container mx-auto">
            <h2 className="text-4xl font-bold text-center text-white mb-12 relative after:block after:w-20 after:h-1 after:bg-blue-500 after:mx-auto after:mt-4 after:rounded-full">About Me</h2>
            <div className="max-w-3xl mx-auto bg-gray-800 p-8 rounded-lg shadow-xl text-gray-200 leading-relaxed border border-gray-700">
              <p className="mb-4 text-lg">
                Hello! I'm <span className="font-semibold text-blue-400">Your Name</span>, a dedicated and innovative React developer with a strong passion for crafting elegant, scalable, and user-centric web applications. My journey in development has been driven by a continuous desire to learn, build, and solve complex problems with efficient and clean code.
              </p>
              <p className="mb-4 text-lg">
                I specialize in modern JavaScript frameworks like React.js, leveraging hooks, context API, and state management libraries to create dynamic and responsive user interfaces. My expertise extends to building robust backend systems with Node.js and managing databases like MongoDB, allowing me to deliver comprehensive full-stack solutions.
              </p>
              <h3 className="text-2xl font-semibold text-blue-400 mb-3 mt-6">My Approach:</h3>
              <ul className="list-disc list-inside space-y-2 mb-4 text-lg">
                <li><span className="font-semibold">Clean Code:</span> Writing maintainable, readable, and well-documented code is paramount.</li>
                <li><span className="font-semibold">User Experience (UX):</span> I prioritize creating intuitive and delightful experiences for end-users.</li>
                <li><span className="font-semibold">Performance Optimization:</span> Ensuring applications are fast, efficient, and responsive on all devices.</li>
                <li><span className="font-semibold">Continuous Learning:</span> The tech landscape evolves rapidly, and I'm always eager to embrace new tools and best practices.</li>
              </ul>
              <p className="text-lg">
                When I'm not coding, you can find me [mention a hobby or interest, e.g., exploring new hiking trails, diving into a good book, or experimenting with new recipes]. I'm always open to new challenges and collaborations. Let's build something amazing together!
              </p>
              <div className="mt-8 pt-6 border-t border-gray-700">
                <h3 className="text-2xl font-semibold text-blue-400 mb-3">Professional Documents:</h3>
                <div className="flex flex-col md:flex-row md:space-x-4 space-y-4 md:space-y-0 mt-4">
                  <a
                    href="/your-resume.pdf" // Ensure this PDF is in your `public` folder
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center justify-center space-x-3 shadow-md border border-blue-500"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M6 2a2 2 0 00-2 2v12a2 2 0 002 2h8a2 2 0 002-2V7.414A2 2 0 0015.414 6L12 2.586A2 2 0 0010.586 2H6zm5 6a1 1 0 10-2 0v2.586l-1.293-1.293a1 1 0 00-1.414 1.414l3 3a1 1 0 001.414 0l3-3a1 1 0 00-1.414-1.414L11 10.586V8z" clipRule="evenodd" />
                    </svg>
                    <span>Download My Résumé</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Skills Section */}
        <section id="skills" className="py-20 px-8 md:px-16 lg:px-24 bg-gray-800 bg-opacity-90 relative z-10">
          <div className="container mx-auto">
            <h2 className="text-4xl font-bold text-center text-white mb-12 relative after:block after:w-20 after:h-1 after:bg-blue-500 after:mx-auto after:mt-4 after:rounded-full">My Skills</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {skillsData.map((category, index) => (
                <div key={index} className="bg-gray-700 p-8 rounded-lg shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-300 border border-gray-600">
                  <h3 className="text-2xl font-semibold text-blue-400 mb-4">{category.category}</h3>
                  <ul className="space-y-3">
                    {category.skills.map((skill, i) => (
                      <li key={i} className="flex items-center text-lg text-gray-200">
                        <span className="text-green-400 mr-3 text-xl">
                          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 inline-block" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                          </svg>
                        </span>
                        {skill}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Projects Section */}
        <section id="projects" className="py-20 px-8 md:px-16 lg:px-24 bg-gray-900 bg-opacity-90 relative z-10">
          <div className="container mx-auto">
            <h2 className="text-4xl font-bold text-center text-white mb-12 relative after:block after:w-20 after:h-1 after:bg-blue-500 after:mx-auto after:mt-4 after:rounded-full">My Projects</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
              {portfolioProjects.map((project) => (
                <div key={project.id} className="bg-gray-800 rounded-lg shadow-xl overflow-hidden transform hover:scale-105 transition-all duration-300 border border-gray-700">
                  <img src={project.image} alt={project.title} className="w-full h-56 object-cover" />
                  <div className="p-6">
                    <h3 className="text-2xl font-semibold text-blue-400 mb-3">{project.title}</h3>
                    <p className="text-gray-300 mb-4 line-clamp-3">{project.description}</p>
                    <div className="flex flex-wrap gap-2 mb-4">
                      {project.technologies.map((tech) => (
                        <span key={tech} className="bg-blue-700 text-blue-100 text-sm px-3 py-1 rounded-full">{tech}</span>
                      ))}
                    </div>
                    <div className="flex justify-between items-center mt-6">
                      {project.demoLink && (
                        <a href={project.demoLink} target="_blank" rel="noopener noreferrer" className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-5 rounded-full flex items-center space-x-2 transition-colors duration-300 border border-blue-500">
                          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                            <path fillRule="evenodd" d="M12.586 4.586a2 2 0 112.828 2.828l-3.232 3.232a1 1 0 01-1.414-1.414l3.232-3.232a.5.5 0 00-.707-.707l-3.232 3.232a1 1 0 11-1.414-1.414l3.232-3.232a2 2 0 012.828 0z" clipRule="evenodd" />
                            <path fillRule="evenodd" d="M3.586 15.414a2 2 0 112.828-2.828l3.232-3.232a1 1 0 111.414 1.414L7.828 14.414a.5.5 0 00.707.707l3.232-3.232a1 1 0 111.414 1.414l-3.232 3.232a2 2 0 01-2.828 0z" clipRule="evenodd" />
                          </svg>
                          <span>Demo</span>
                        </a>
                      )}
                      {project.githubLink && (
                        <a href={project.githubLink} target="_blank" rel="noopener noreferrer" className="bg-gray-700 hover:bg-gray-600 text-white font-semibold py-2 px-5 rounded-full flex items-center space-x-2 transition-colors duration-300 border border-gray-600">
                          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor">
                            <path fillRule="evenodd" d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.6.111.82-.25.82-.553 0-.272-.009-1.002-.015-1.979-3.337.724-4.042-1.61-4.042-1.61-.542-1.373-1.322-1.743-1.322-1.743-1.087-.745.084-.73.084-.73 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.31.468-2.381 1.236-3.221-.124-.303-.535-1.524.118-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.046.138 3.003.404 2.292-1.552 3.3-.846 3.3-.846.653 1.653.242 2.874.118 3.176.77.84 1.236 1.911 1.236 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222 0 1.604-.015 2.895-.015 3.284 0 .307.218.667.828.553 4.769-1.587 8.204-6.085 8.204-11.387C24 5.373 18.627 0 12 0z" clipRule="evenodd" />
                          </svg>
                          <span>GitHub</span>
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="py-20 px-8 md:px-16 lg:px-24 bg-gray-800 bg-opacity-90 relative z-10">
          <div className="container mx-auto">
            <h2 className="text-4xl font-bold text-center text-white mb-12 relative after:block after:w-20 after:h-1 after:bg-blue-500 after:mx-auto after:mt-4 after:rounded-full">Contact Me</h2>
            <div className="max-w-xl mx-auto bg-gray-700 p-8 rounded-lg shadow-xl border border-gray-600">
              <p className="text-gray-200 mb-6 text-center">I'd love to hear from you! Please fill out the form below or reach out via my social links.</p>
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  const name = document.getElementById('contact-name').value;
                  const email = document.getElementById('contact-email').value;
                  const message = document.getElementById('contact-message').value;

                  const subject = encodeURIComponent(`Portfolio Inquiry from ${name}`);
                  const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`);
                  const mailtoLink = `mailto:your.email@example.com?subject=${subject}&body=${body}`; // REPLACE with your actual email
                  window.open(mailtoLink, '_blank');
                }}
                className="space-y-6"
              >
                <div>
                  <label htmlFor="contact-name" className="block text-lg font-medium text-gray-200 mb-2">Name</label>
                  <input type="text" id="contact-name" name="name" className="mt-1 block w-full rounded-md border-gray-600 bg-gray-900 text-white shadow-sm focus:border-blue-500 focus:ring-blue-500 p-3" placeholder="Your Name" required />
                </div>
                <div>
                  <label htmlFor="contact-email" className="block text-lg font-medium text-gray-200 mb-2">Email</label>
                  <input type="email" id="contact-email" name="email" className="mt-1 block w-full rounded-md border-gray-600 bg-gray-900 text-white shadow-sm focus:border-blue-500 focus:ring-blue-500 p-3" placeholder="your.email@example.com" required />
                </div>
                <div>
                  <label htmlFor="contact-message" className="block text-lg font-medium text-gray-200 mb-2">Message</label>
                  <textarea id="contact-message" name="message" rows="5" className="mt-1 block w-full rounded-md border-gray-600 bg-gray-900 text-white shadow-sm focus:border-blue-500 focus:ring-blue-500 p-3" placeholder="Your message..." required></textarea>
                </div>
                <button
                  type="submit"
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-6 rounded-md shadow-lg transform hover:scale-105 transition-transform duration-300 text-lg border border-blue-500"
                >
                  Send Message
                </button>
              </form>

              <div className="mt-10 pt-6 border-t border-gray-600 text-center">
                <h3 className="text-2xl font-semibold text-gray-200 mb-4">Connect with me:</h3>
                <div className="flex justify-center space-x-6">
                  <a href="https://linkedin.com/in/your-profile" target="_blank" rel="noopener noreferrer" className="text-blue-400 hover:text-blue-200 transition-colors text-lg flex items-center space-x-2">
                    <i className="fab fa-linkedin fa-2x"></i> <span>LinkedIn</span>
                  </a>
                  <a href="https://github.com/your-username" target="_blank" rel="noopener noreferrer" className="text-gray-300 hover:text-gray-100 transition-colors text-lg flex items-center space-x-2">
                    <i className="fab fa-github fa-2x"></i> <span>GitHub</span>
                  </a>
                  <a href="https://twitter.com/your-handle" target="_blank" rel="noopener noreferrer" className="text-blue-300 hover:text-blue-100 transition-colors text-lg flex items-center space-x-2">
                    <i className="fab fa-twitter fa-2x"></i> <span>Twitter</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

      </main>

      {/* Footer */}
      <footer className="bg-gray-900 py-8 text-center text-gray-400 text-sm relative z-10">
        <div className="container mx-auto">
          &copy; {new Date().getFullYear()} Your Name. All rights reserved. | Built with React & Tailwind CSS.
        </div>
      </footer>
    </div>
  );
}

export default App;


import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import AboutSection from './components/AboutSection';
import SkillsSection from './components/SkillsSection';
import ProjectsSection from './components/ProjectsSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
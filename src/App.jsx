// src/App.jsx
import React, { useCallback, useMemo, useState, useEffect } from 'react'; // NEW: useState, useEffect
import Particles from 'react-tsparticles';
import { loadSlim } from 'tsparticles-slim';
import { TypeAnimation } from 'react-type-animation';
import { FaReact, FaJs, FaHtml5, FaCss3Alt, FaNodeJs, FaGitAlt } from "react-icons/fa";
import { SiRedux, SiTailwindcss, SiStyledcomponents, SiMongodb, SiExpress, SiVite, SiWebpack, SiVisualstudiocode, SiNetlify, SiVercel } from "react-icons/si";
import { MdDesignServices } from "react-icons/md";
import { GiBrain } from "react-icons/gi";


// --- ASSETS ---
import profilePic from './assets/photo.jpg';
import projectPlaceholder1 from './assets/project1.png';
import projectPlaceholder2 from './assets/project2.png';
import projectPlaceholder3 from './assets/project3.png';
import projectPlaceholder4 from './assets/project4.png'
import projectPlaceholder5 from "./assets/project5.png"


// --- COMPONENTS & SECTIONS ---
import AnimatedOnScroll from './components/AnimatedOnScroll'; // NEW IMPORT
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import AboutSection from './components/AboutSection';
import SkillsSection from './components/SkillsSection';
import ProjectsSection from './components/ProjectsSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';

// --- GLOBAL DATA ---
const YOUR_NAME = "Nishant Tiwari"; // <-- CUSTOMIZE THIS!

const portfolioProjects = [
  {
    id: 'elearning-platform',
    title: 'Study Notion',
    technologies: ['React', 'Node.js', 'Express.js', 'MongoDB', 'Tailwind CSS'],
    description: 'A full-stack e-learning platform solution with user authentication, category catalog, multiple courses, and secure payment processing. Features include an instructor-dashboard for adding course and student-dashboard to study.',
    demoLink: 'https://task-manager-demo.firebaseapp.com',
    githubLink: 'https://github.com/nishant-9198/Ed-tech',
    image: projectPlaceholder3,
  },
  {
  id: 'shop-at-shopfast',
  title: 'Shop-at-Shopfast',
  technologies: ['JavaScript', 'React', 'React Router', 'HTML', 'CSS'],
  description: 'A responsive e-commerce website with product listings, shopping cart, and dynamic routing using React Router. Simulates a real shopping experience.',
  demoLink: 'https://shop-at-shopfast.netlify.app', // replace with actual live link
  githubLink: 'https://github.com/nishant-9198/shop-at-shopfast',
  image: projectPlaceholder4,
},
  {
    id: 'weather-app',
    title: 'Weather App',
    technologies: ['JavaScript', 'RESTful APIs', 'HTML', 'CSS'],
    description: 'A real-time weather application that fetches data from a public API. Displays current conditions with a dynamic UI that updates based on API responses.',
    demoLink: 'https://raindrop-radar.netlify.app', // replace with actual live link
    githubLink: 'https://github.com/nishant-9198/raindrop',
    image: projectPlaceholder1,
  },
  {
    id: 'password-generator',
    title: 'Password Generator',
    technologies: ['JavaScript', 'HTML', 'CSS'],
    description: 'A customizable password generator with options for length, inclusion of special characters, and strength validation. Built to ensure security and usability.',
    demoLink: 'https://gen-lock.netlify.app', // replace with actual live link
    githubLink: 'https://github.com/nishant-9198/gen-lock',
    image: projectPlaceholder2,
  },
  {
  id: 'spotify-clone',
  title: 'Spotify Clone',
  technologies: ['JavaScript', 'HTML', 'CSS'],
  description: 'A front-end clone of the Spotify interface with music playback controls, playlist UI, and a responsive design for cross-device compatibility.',
  demoLink: 'https://your-live-site-link.com', // replace with actual live link if available
  githubLink: 'https://github.com/nishant-9198/Spotify-clone',
  image: projectPlaceholder5,
},
  
];

const skillsData = [
  {
    category: "Frontend Development",
    skills: [
      { name: "React.js (Hooks, Context API, Redux Toolkit)", icon: <FaReact className="text-blue-400 text-2xl" /> },
      { name: "JavaScript (ES6+)", icon: <FaJs className="text-yellow-400 text-2xl" /> },
      { name: "HTML5", icon: <FaHtml5 className="text-orange-500 text-2xl" /> },
      { name: "CSS3 (Tailwind, Styled Components)", icon: <FaCss3Alt className="text-blue-500 text-2xl" /> },
      { name: "Tailwind CSS", icon: <SiTailwindcss className="text-teal-400 text-2xl" /> },
      { name: "Styled Components", icon: <SiStyledcomponents className="text-pink-400 text-2xl" /> },
      { name: "Responsive Design", icon: <MdDesignServices className="text-purple-400 text-2xl" /> },
      { name: "UI/UX Principles", icon: <MdDesignServices className="text-indigo-400 text-2xl" /> },
    ],
  },
  {
    category: "Backend Development",
    skills: [
      { name: "Node.js", icon: <FaNodeJs className="text-green-500 text-2xl" /> },
      { name: "Express.js", icon: <SiExpress className="text-gray-300 text-2xl" /> },
      { name: "RESTful APIs", icon: <SiExpress className="text-gray-400 text-2xl" /> },
      { name: "MongoDB", icon: <SiMongodb className="text-green-400 text-2xl" /> },
    ],
  },
  {
    category: "Tools & Other",
    skills: [
      { name: "Git / GitHub", icon: <FaGitAlt className="text-red-500 text-2xl" /> },
      { name: "Webpack", icon: <SiWebpack className="text-blue-400 text-2xl" /> },
      { name: "Vite", icon: <SiVite className="text-purple-400 text-2xl" /> },
      { name: "VS Code", icon: <SiVisualstudiocode className="text-blue-500 text-2xl" /> },
      { name: "Problem Solving", icon: <GiBrain className="text-yellow-500 text-2xl" /> },
      { name: "Cloud Deployment (Vercel, Netlify)", icon: <SiVercel className="text-white text-2xl" /> },
      { name: "Netlify", icon: <SiNetlify className="text-green-500 text-2xl" /> },
    ],
  },
];

const YOUR_EMAIL = "nishtiwari9956@gmail.com"; // <-- CUSTOMIZE THIS!
const SOCIAL_LINKS = {
  linkedin: "https://www.linkedin.com/in/nishant-tiwari-919266314", // <-- CUSTOMIZE THIS!
  github: "https://github.com/nishant-9198",       // <-- CUSTOMIZE THIS!
  //twitter: "https://twitter.com/your-handle",       // <-- CUSTOMIZE THIS!
};
const YOUR_RESUME_PDF_LINK = "/resume.pdf"; // <-- CONFIRM THIS PATH (PDF must be in public folder)


function App() {
  const [theme, setTheme] = useState('dark'); // 'dark' or 'light'
  const [scrollProgress, setScrollProgress] = useState(0);

  // Set initial theme from localStorage or system preference
  useEffect(() => {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) {
      setTheme(savedTheme);
      document.documentElement.classList.add(savedTheme);
    } else if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
      setTheme('dark');
      document.documentElement.classList.add('dark');
    } else {
      setTheme('light');
      document.documentElement.classList.add('light');
    }
  }, []);

  // Toggle theme
  const toggleTheme = useCallback(() => {
    setTheme(prevTheme => {
      const newTheme = prevTheme === 'dark' ? 'light' : 'dark';
      localStorage.setItem('theme', newTheme);
      document.documentElement.classList.remove(prevTheme);
      document.documentElement.classList.add(newTheme);
      return newTheme;
    });
  }, []);

  // Handle scroll to section
  const handleScrollTo = (id) => {
    document.getElementById(id).scrollIntoView({ behavior: 'smooth' });
  };

  // Scroll progress indicator logic
  useEffect(() => {
    const handleScrollProgress = () => {
      const scrollPx = document.documentElement.scrollTop;
      const winHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      const scrolled = (scrollPx / winHeight) * 100;
      setScrollProgress(scrolled);
    };

    window.addEventListener('scroll', handleScrollProgress);
    return () => window.removeEventListener('scroll', handleScrollProgress);
  }, []);

  // Particles.js setup (remains the same)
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
          value: '#ffffff',
        },
        links: {
          color: '#ffffff',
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
    <div className={`min-h-screen relative overflow-hidden font-inter transition-colors duration-500
      ${theme === 'dark' ? 'bg-gradient-to-br from-gray-900 via-black to-indigo-900 text-gray-100' : 'bg-gradient-to-br from-blue-100 via-white to-purple-100 text-gray-900'}
    `}>
      {/* Particles Background - only render in dark mode for a cleaner light mode */}
      {theme === 'dark' && (
        <Particles
          id="tsparticles"
          init={particlesInit}
          loaded={particlesLoaded}
          options={particlesOptions}
          className="absolute inset-0 z-0"
        />
      )}

      {/* Scroll Progress Indicator */}
      <div className="fixed top-0 left-0 h-1 bg-blue-500 z-50 transition-all duration-300" style={{ width: `${scrollProgress}%` }}></div>


      {/* Navigation Bar */}
      {/* Navigation Bar - UPDATED PROPS */}
      <Navbar handleScrollTo={handleScrollTo} yourName={YOUR_NAME} toggleTheme={toggleTheme} theme={theme} />


      <main className="relative z-10 pt-20">
        {/* Hero Section */}
        <HeroSection profilePic={profilePic} handleScrollTo={handleScrollTo} yourName={YOUR_NAME} theme={theme}/>

        {/* About Section */}
        <AboutSection yourName={YOUR_NAME} yourResumePdfLink={YOUR_RESUME_PDF_LINK} theme={theme}/>

        {/* Skills Section */}
        <SkillsSection skillsData={skillsData} theme={theme}/>

        {/* Projects Section */}
        <ProjectsSection portfolioProjects={portfolioProjects} theme={theme}/>

        {/* Contact Section */}
        <ContactSection yourEmail={YOUR_EMAIL} socialLinks={SOCIAL_LINKS} theme={theme}/>
      </main>

      {/* Footer */}
      <Footer yourName={YOUR_NAME} theme={theme}/>
    </div>
  );
}

export default App;
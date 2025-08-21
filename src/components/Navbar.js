// src/sections/Navbar.jsx
import React, { useState, useEffect } from 'react';

function Navbar({ handleScrollTo, yourName, toggleTheme, theme }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) { // Adjust scroll threshold as needed
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const toggleMobileMenu = () => { // Function to toggle mobile menu
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const handleMenuItemClick = (id) => { // Function for menu item click
    handleScrollTo(id);
    setIsMobileMenuOpen(false); // Close menu after clicking
  };

  // Define common button classes for mobile menu items
  const mobileMenuItemClasses = `
    w-4/5 py-3 rounded-lg text-center
    text-gray-300 bg-none border-2 border-gray-700
    hover:text-blue-300
    hover:bg-gray-700
    hover:border-blue-500
    hover:shadow-lg
    hover:scale-105
    active:bg-black/50
    active:border-blue-600
    transition-all duration-300 ease-out text-xl font-semibold
  `;

  // Define common classes for desktop navigation links
  const desktopNavLinkClasses = `
    px-4 py-2 rounded-md
    text-gray-300
    bg-none
    border border-transparent
    hover:text-blue-400
    hover:bg-gray-700/50
    hover:border-blue-500
    active:bg-black/50
    active:border-blue-600
    transition-all duration-200 ease-in-out
    font-medium
  `;

  return (
    <>
      <nav className={`fixed top-0 left-0 right-0 z-50 py-4 px-6 md:px-12 transition-all duration-300 ease-in-out
        ${isScrolled ? 'bg-gray-900 bg-opacity-90 backdrop-blur-md shadow-lg' : 'bg-transparent'}
        ${theme === 'dark' ? 'text-gray-100' : 'text-gray-900'}
      `}>
        <div className="container mx-auto flex justify-between items-center">
          <a href="#profile" className="text-xl font-bold text-white hover:text-blue-400 transition-colors">{yourName}</a>
          {/* Desktop navigation links */}
          <div className="hidden md:flex items-center space-x-2">
            <button onClick={() => handleScrollTo('profile')} className={desktopNavLinkClasses}>Profile</button>
            <button onClick={() => handleScrollTo('about')} className={desktopNavLinkClasses}>About</button>
            <button onClick={() => handleScrollTo('skills')} className={desktopNavLinkClasses}>Skills</button>
            <button onClick={() => handleScrollTo('projects')} className={desktopNavLinkClasses}>Projects</button>
            <button onClick={() => handleScrollTo('contact')} className={desktopNavLinkClasses}>Contact</button>

            {/* Dark/Light Mode Toggle */}
            <button
              onClick={toggleTheme}
              className="p-2 rounded-full bg-gray-700 hover:bg-gray-600 transition-colors text-white ml-4"
              aria-label="Toggle dark/light mode"
            >
              {theme === 'dark' ? (
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" viewBox="0 0 20 20" fill="currentColor">
                  <path d="M17.293 13.293A8 8 0 016.707 2.707a8.001 8.001 0 1010.586 10.586z" />
                </svg>
              ) : (
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M10 2a1 1 0 011 1v1a1 1 0 11-2 0V3a1 1 0 011-1zm4 8a4 4 0 11-8 0 4 4 0 018 0zm-.456 4.356A9.953 9.953 0 0013 15c-4.418 0-8-3.582-8-8 0-1.01.233-1.976.65-2.856A4.002 4.002 0 0114 10a4 4 0 01-3.456 4.356zM18 10a1 1 0 01-1 1h-1a1 1 0 110-2h1a1 1 0 011 1zM3 10a1 1 0 01-1 1H1a1 1 0 110-2h1a1 1 0 011 1zM10 18a1 1 0 011 1v1a1 1 0 11-2 0v-1a1 1 0 011-1z" clipRule="evenodd" />
                </svg>
              )}
            </button>
          </div>
          {/* Mobile Menu Button (Hamburger Icon) - This is the one in the main nav */}
          <div className="md:hidden">
            <button
              onClick={toggleMobileMenu}
              className="
                text-white focus:outline-none
                p-2 rounded-md border-2 border-transparent
                hover:border-blue-500 hover:bg-gray-700/50
                active:border-blue-600 active:bg-gray-800/70
                transition-all duration-200 ease-in-out
              "
              aria-label="Toggle mobile menu" // aria-label should be inside the button, not a class
            >
              {isMobileMenuOpen ? (
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
              ) : (
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16"></path></svg>
              )}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Slide-out Menu */}
      <div className={`fixed top-0 right-0 h-full w-64 bg-gray-900 bg-opacity-95 backdrop-blur-md z-40 transform transition-transform duration-300 ease-in-out
        ${isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full'} md:hidden
      `}>
        {/* The close button is now part of the hamburger icon in the main nav.
            We don't need a separate close button within the slide-out menu itself.
            The hamburger icon toggles between hamburger and X.
        */}
        <div className="flex flex-col items-center space-y-4 py-8 mt-20">
          <button onClick={() => handleMenuItemClick('profile')} className={mobileMenuItemClasses}>Profile</button>
          <button onClick={() => handleMenuItemClick('about')} className={mobileMenuItemClasses}>About</button>
          <button onClick={() => handleMenuItemClick('skills')} className={mobileMenuItemClasses}>Skills</button>
          <button onClick={() => handleMenuItemClick('projects')} className={mobileMenuItemClasses}>Projects</button>
          <button onClick={() => handleMenuItemClick('contact')} className={mobileMenuItemClasses}>Contact</button>

          {/* Dark/Light Mode Toggle in Mobile Menu */}
          <button
            onClick={toggleTheme}
            className={`
              ${mobileMenuItemClasses}
              flex items-center justify-center space-x-2 mt-8
            `}
            aria-label="Toggle dark/light mode"
          >
            {theme === 'dark' ? (
              <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7" viewBox="0 0 20 20" fill="currentColor">
                <path d="M17.293 13.293A8 8 0 016.707 2.707a8.001 8.001 0 1010.586 10.586z" />
              </svg>
            ) : (
              <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M10 2a1 1 0 011 1v1a1 1 0 11-2 0V3a1 1 0 011-1zm4 8a4 4 0 11-8 0 4 4 0 018 0zm-.456 4.356A9.953 9.953 0 0013 15c-4.418 0-8-3.582-8-8 0-1.01.233-1.976.65-2.856A4.002 4.002 0 0114 10a4 4 0 01-3.456 4.356zM18 10a1 1 0 01-1 1h-1a1 1 0 110-2h1a1 1 0 011 1zM3 10a1 1 0 01-1 1H1a1 1 0 110-2h1a1 1 0 011 1zM10 18a1 1 0 011 1v1a1 1 0 11-2 0v-1a1 1 0 011-1z" clipRule="evenodd" />
              </svg>
            )}
            <span className="ml-2">{theme === 'dark' ? 'Dark Mode' : 'Light Mode'}</span>
          </button>
        </div>
      </div>
    </>
  );
}

export default Navbar;
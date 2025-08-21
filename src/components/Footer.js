// src/sections/Footer.jsx
import React from 'react';

function Footer({ yourName }) { // Receive props
  return (
    <footer className="bg-gray-900 py-8 text-center text-gray-400 text-sm relative z-10">
      <div className="container mx-auto">
        &copy; {new Date().getFullYear()} {yourName}. All rights reserved. | Built with React & Tailwind CSS.
      </div>
    </footer>
  );
}

export default Footer;
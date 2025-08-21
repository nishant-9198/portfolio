// src/sections/ContactSection.jsx
import React from "react";
import AnimatedOnScroll from "../components/AnimatedOnScroll";
import Tilt from "react-parallax-tilt";
import {
  FaUser,
  FaEnvelope,
  FaRegCommentDots,
  FaLinkedin,
  FaGithub,
} from "react-icons/fa";

function ContactSection({ yourEmail, socialLinks }) {
  return (
    <section
      id="contact"
      className="py-20 px-8 md:px-16 lg:px-24 bg-transparent bg-opacity-90 relative z-10"
    >
      <div className="container mx-auto">
        <AnimatedOnScroll
          animation="fade-in-up"
          threshold={0.2}
          className="w-full"
        >
          {/* Section Title */}
          <h2
            className="text-4xl font-bold text-center text-black dark:text-white mb-12 relative
                       after:block after:w-20 after:h-1 after:bg-blue-500 after:mx-auto after:mt-4 after:rounded-full"
          >
            Contact Me
          </h2>

          {/* Card with Tilt + Glow */}
          <Tilt
            tiltMaxAngleX={8}
            tiltMaxAngleY={8}
            scale={1.03}
            transitionSpeed={400}
            glareEnable={true}
            glareColor="rgba(59,130,246,0.3)"
            glareMaxOpacity={0.35}
            className="w-full"
          >
            <div
              className="max-w-xl mx-auto 
                         bg-white dark:bg-gray-800/40 
                         p-8 rounded-lg 
                         shadow-[0_4px_20px_rgba(0,0,0,0.2)] dark:shadow-[0_4px_20px_rgba(0,0,0,0.6)]
                         border border-gray-300 dark:border-gray-600 
                         transition-all duration-500 
                         hover:shadow-[0_0_45px_rgba(59,130,246,0.5)] dark:hover:shadow-[0_0_50px_rgba(59,130,246,0.8)]"
            >
              {/* Intro */}
              <p className="text-black dark:text-gray-200 mb-6 text-center">
                I'd love to hear from you! Please fill out the form below or
                connect via my social links.
              </p>

              {/* Form */}
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  const name = document.getElementById("contact-name").value;
                  const email = document.getElementById("contact-email").value;
                  const message =
                    document.getElementById("contact-message").value;

                  const subject = encodeURIComponent(
                    `Portfolio Inquiry from ${name}`
                  );
                  const body = encodeURIComponent(
                    `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`
                  );
                  const mailtoLink = `mailto:${yourEmail}?subject=${subject}&body=${body}`;
                  window.open(mailtoLink, "_blank");
                }}
                className="space-y-6"
              >
                {/* Name */}
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-lg font-medium text-black dark:text-gray-200 mb-2"
                  >
                    Name
                  </label>
                  <div className="relative">
                    <FaUser className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 dark:text-gray-400 transition duration-300 peer-focus:text-blue-500 peer-focus:drop-shadow-[0_0_8px_#3b82f6]" />
                    <input
                      type="text"
                      id="contact-name"
                      name="name"
                      className="peer pl-10 block w-full rounded-md 
                                 border border-gray-300 dark:border-gray-600 
                                 bg-gray-100 dark:bg-gray-900 
                                 text-black dark:text-white 
                                 p-3 shadow-sm 
                                 focus:border-blue-500 focus:ring-blue-500 
                                 transition-all duration-300 
                                 hover:shadow-[0_0_18px_rgba(59,130,246,0.4)] dark:hover:shadow-[0_0_18px_rgba(59,130,246,0.6)]"
                      placeholder="Your Name"
                      required
                    />
                  </div>
                </div>

                {/* Email */}
                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-lg font-medium text-black dark:text-gray-200 mb-2"
                  >
                    Email
                  </label>
                  <div className="relative">
                    <FaEnvelope className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 dark:text-gray-400 transition duration-300 peer-focus:text-blue-500 peer-focus:drop-shadow-[0_0_8px_#3b82f6]" />
                    <input
                      type="email"
                      id="contact-email"
                      name="email"
                      className="peer pl-10 block w-full rounded-md 
                                 border border-gray-300 dark:border-gray-600 
                                 bg-gray-100 dark:bg-gray-900 
                                 text-black dark:text-white 
                                 p-3 shadow-sm 
                                 focus:border-blue-500 focus:ring-blue-500 
                                 transition-all duration-300 
                                 hover:shadow-[0_0_18px_rgba(59,130,246,0.4)] dark:hover:shadow-[0_0_18px_rgba(59,130,246,0.6)]"
                      placeholder="your.email@example.com"
                      required
                    />
                  </div>
                </div>

                {/* Message */}
                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-lg font-medium text-black dark:text-gray-200 mb-2"
                  >
                    Message
                  </label>
                  <div className="relative">
                    <FaRegCommentDots className="absolute left-3 top-3 text-gray-500 dark:text-gray-400 transition duration-300 peer-focus:text-blue-500 peer-focus:drop-shadow-[0_0_8px_#3b82f6]" />
                    <textarea
                      id="contact-message"
                      name="message"
                      rows="5"
                      className="peer pl-10 block w-full rounded-md 
                                 border border-gray-300 dark:border-gray-600 
                                 bg-gray-100 dark:bg-gray-900 
                                 text-black dark:text-white 
                                 p-3 shadow-sm 
                                 focus:border-blue-500 focus:ring-blue-500 
                                 transition-all duration-300 
                                 hover:shadow-[0_0_18px_rgba(59,130,246,0.4)] dark:hover:shadow-[0_0_18px_rgba(59,130,246,0.6)]"
                      placeholder="Your message..."
                      required
                    ></textarea>
                  </div>
                </div>

                {/* Button */}
                <button
                  type="submit"
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-6 
                             rounded-md shadow-lg border border-blue-500 text-lg
                             transform transition-all duration-300 
                             hover:scale-105 hover:shadow-[0_0_25px_rgba(59,130,246,0.8)]"
                >
                  Send Message
                </button>
              </form>

              {/* Social Links */}
              <div className="mt-10 pt-6 border-t border-gray-300 dark:border-gray-600 text-center">
                <h3 className="text-2xl font-semibold text-black dark:text-gray-200 mb-4">
                  Connect with me:
                </h3>
                <div className="flex justify-center space-x-6">
                  {/* LinkedIn */}
                  <a
                    href={socialLinks.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-700 dark:text-blue-400 hover:text-blue-500 dark:hover:text-blue-200 
                               transition-all duration-300 flex items-center space-x-2 
                               hover:scale-110 hover:drop-shadow-[0_0_20px_#3b82f6] px-3 py-2 rounded-lg"
                  >
                    <FaLinkedin className="text-2xl" /> <span>LinkedIn</span>
                  </a>

                  {/* GitHub */}
                  <a
                    href={socialLinks.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-black dark:text-gray-300 hover:text-gray-800 dark:hover:text-gray-100 
                               transition-all duration-300 flex items-center space-x-2 
                               hover:scale-110 hover:drop-shadow-[0_0_20px_#fff] px-3 py-2 rounded-lg"
                  >
                    <FaGithub className="text-2xl" /> <span>GitHub</span>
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

export default ContactSection;

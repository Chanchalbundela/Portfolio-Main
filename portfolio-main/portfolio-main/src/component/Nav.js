import React, { useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";

const Nav = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const menuVariants = {
    hidden: { opacity: 0, y: -20 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <nav className="bg-gradient-to-br from-blue-100 via-white to-blue-200 shadow-md fixed top-0 left-0 w-full z-50">
      <div className="container mx-auto px-4 py-3 flex items-center justify-between">
        {/* Portfolio Name */}
        <Link to="/">
          <motion.h1
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="text-2xl font-bold text-blue-600 hover:text-blue-800 transition"
          >
            Abhishek Singh
          </motion.h1>
        </Link>

        {/* Navigation Links */}
        <div className="hidden md:flex space-x-6">
          <a href="#about" className="text-gray-600 hover:text-blue-600 transition font-medium">
            About
          </a>
          
            <a href="#Skills" className="text-gray-600 hover:text-blue-600 transition font-medium">
              Skills
            </a>

            <a href="#Experience" className="text-gray-600 hover:text-blue-600 transition font-medium">
              Experience
            </a>
         
          <a href="#Education" className="text-gray-600 hover:text-blue-600 transition font-medium">
            Education
          </a>
          <a href="#Projects" className="text-gray-600 hover:text-blue-600 transition font-medium">
            Projects
          </a>
           <a href="#Minor Projects" className="text-gray-600 hover:text-blue-600 transition font-medium">
            Minor Projects
          </a>
          <a href="#Certifications" className="text-gray-600 hover:text-blue-600 transition font-medium">
            Certifications
          </a>
           <a href="#Contacts" className="text-gray-600 hover:text-blue-600 transition font-medium">
            Contacts
          </a>
          
        </div>

        {/* Download Resume Button */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3, duration: 0.6 }}
        >
          <a
            href="https://drive.google.com/file/d/1_Pxb94czkIJfiXHt-4zZD0r-f-gsEN9t/view?usp=drive_link"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden md:block bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded-lg shadow-md transition font-medium"
          >
            View Resume
          </a>
        </motion.div>

        {/* Mobile Menu Toggle */}
        <div className="md:hidden flex items-center">
          <button
            id="menu-btn"
            className="focus:outline-none"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <svg
              className="w-7 h-7 text-blue-600"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h16M4 18h16"
              ></path>
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Navigation Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="menu"
            initial="hidden"
            animate="visible"
            exit="hidden"
            variants={menuVariants}
            transition={{ duration: 0.4 }}
            className="flex flex-col space-y-4 px-6 py-6 md:hidden bg-white shadow-md"
          >
            <a href="#about" className="text-gray-600 hover:text-blue-600 transition font-medium">
              About
            </a>
            <Link to="/skillsHeader">
              <p className="text-gray-600 hover:text-blue-600 transition font-medium">
                Skills & Experience
              </p>
            </Link>
            <a href="#education" className="text-gray-600 hover:text-blue-600 transition font-medium">
              Education
            </a>
            <a href="#projects" className="text-gray-600 hover:text-blue-600 transition font-medium">
              Projects
            </a>
            <Link to="/contentsHeader">
              <p className="text-gray-600 hover:text-blue-600 transition font-medium">
                Contacts
              </p>
            </Link>
            <a
              href="https://drive.google.com/file/d/1IzzxMg6XIBhIB4poxcsGeXWG8w0hjO7f/view?usp=drive_link"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded-lg shadow-md transition font-medium"
            >
              View Resume
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Nav;
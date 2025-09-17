import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";

const roles = [
  "Web Developer",
  "Frontend Developer",
  "Backend Developer",
  "Software Engineer",
];

const Main = () => {
  const [currentRole, setCurrentRole] = useState("");
  const [roleIndex, setRoleIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const typeEffect = () => {
      const currentText = roles[roleIndex];
      if (!isDeleting) {
        setCurrentRole((prev) => prev + currentText[charIndex]);
        if (charIndex < currentText.length - 1) {
          setCharIndex((prev) => prev + 1);
        } else {
          setIsDeleting(true);
        }
      } else {
        setCurrentRole((prev) => prev.slice(0, -1));
        if (currentRole.length === 0) {
          setIsDeleting(false);
          setRoleIndex((prev) => (prev + 1) % roles.length);
          setCharIndex(0);
        }
      }
    };

    const timer = setTimeout(typeEffect, isDeleting ? 150 : 200);
    return () => clearTimeout(timer);
  }, [currentRole, charIndex, roleIndex, isDeleting]);

  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-blue-100 via-white to-blue-200 text-gray-900 overflow-hidden">
      {/* Profile Section */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="flex flex-col items-center text-center"
      >
        {/* Welcome */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 1 }}
          className="text-xl text-blue-600 font-semibold tracking-wide mb-2"
        >
          👋 Welcome to my Portfolio
        </motion.p>

        {/* Profile Image */}
        <motion.img
          src="https://avatars.githubusercontent.com/u/108977081?v=4"
          alt="Abhishek Singh"
          className="w-40 h-40 rounded-full border-4 border-blue-600 shadow-xl hover:scale-105 transition-transform duration-300"
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1, delay: 0.5 }}
        />

        {/* Name */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.8 }}
          className="text-5xl font-extrabold mt-6"
        >
          I am <span className="text-blue-700">Abhishek Singh</span>
        </motion.h1>

        {/* Role Typewriter */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 1 }}
          className="text-2xl text-blue-600 mt-4 font-bold h-10"
        >
          {currentRole}<span className="animate-pulse">|</span>
        </motion.p>

        {/* Download CV Button */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1.5, duration: 0.8 }}
          className="mt-6"
        >
          <a
            href="https://drive.google.com/file/d/1_Pxb94czkIJfiXHt-4zZD0r-f-gsEN9t/view?usp=drive_link"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-blue-600 hover:bg-blue-500 text-white py-3 px-8 rounded-full text-lg font-semibold shadow-md transition-all duration-300 ease-in-out"
          >
            View CV
          </a>
        </motion.div>

        {/* Social Links */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.8, duration: 1 }}
          className="mt-6 flex space-x-8"
        >
          <a
            href="https://linkedin.com/in/abhishek-singh-a51483260"
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-700 text-xl font-semibold hover:underline hover:scale-105 transition-transform duration-200"
          >
            LinkedIn
          </a>
          <a
            href="https://github.com/abhishek2002singh"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-900 text-xl font-semibold hover:underline hover:scale-105 transition-transform duration-200"
          >
            GitHub
          </a>
        </motion.div>

        {/* Contact Information */}
<motion.div
  initial={{ opacity: 0, y: 20 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ delay: 2, duration: 1 }}
  className="mt-8 text-center space-y-2"
>
  <p className="text-lg font-medium text-gray-800">
    📞 Phone: <span className="text-blue-700">9569862364</span>
  </p>
  <p className="text-lg font-medium text-gray-800">
    📧 Email:{" "}
    <a
      href="mailto:singhsabhishek23@gmail.com"
      className="text-blue-700 hover:underline"
    >
      singhsabhishek23@gmail.com
    </a>
  </p>
  <p className="text-lg font-medium text-gray-800">
    📧 Alternative Email:{" "}
    <a
      href="mailto:ietabhisheksingh23@gmail.com"
      className="text-blue-700 hover:underline"
    >
      ietabhisheksingh23@gmail.com
    </a>
  </p>
</motion.div>

      </motion.div>
    </main>
  );
};

export default Main;

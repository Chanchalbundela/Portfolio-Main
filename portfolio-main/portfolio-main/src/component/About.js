import React from "react";
import { motion } from "framer-motion";
import { FaGithub, FaLinkedin, FaInstagram, FaFacebook } from "react-icons/fa";

const About = () => {
  return (
    <section
      id="about"
      className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-gray-50 to-blue-100 px-6 py-12 text-gray-800"
    >
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="max-w-4xl text-center"
      >
        <h2 className="text-4xl font-extrabold text-blue-700 mb-6">About Me</h2>

        <p className="text-lg leading-relaxed mb-6">
          Hey, I'm <span className="font-semibold">Abhishek Singh</span>, a B.Tech graduate in Information Technology and a passionate full-stack web developer.
          I specialize in the <span className="text-blue-600 font-medium">MERN stack</span>—MongoDB,
          Express.js, React.js, and Node.js. I love building dynamic, responsive
          applications that provide smooth and engaging user experiences.
        </p>

        <p className="text-lg leading-relaxed mb-6">
          I work comfortably on both front-end and back-end development—from
          crafting interactive UIs with React to implementing APIs and server-side
          logic using Node.js and Express. With MongoDB, I design scalable and
          efficient databases to ensure applications remain fast and reliable.
          I'm always curious to explore new technologies and apply them to real-world
          projects.
        </p>

        <p className="text-lg leading-relaxed mb-6">
          My goal is to create impactful solutions that combine creativity and
          functionality, making a difference for users. Beyond coding, I enjoy
          reading, listening to music, and spending quality time with family and
          friends while embracing a balanced lifestyle.
        </p>

        {/* Social Links */}
        <div className="flex justify-center space-x-6 mt-8 text-2xl">
          <a
            href="https://github.com/abhishek2002singh"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-700 hover:text-black transition"
          >
            <FaGithub />
          </a>
          <a
            href="https://www.linkedin.com/in/abhishek-singh-a51483260/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-700 hover:text-blue-800 transition"
          >
            <FaLinkedin />
          </a>
          <a
            href="https://www.instagram.com/abhishek7422yadav/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-pink-600 hover:text-pink-700 transition"
          >
            <FaInstagram />
          </a>
          <a
            href="https://www.facebook.com/abhishek.yadav.904286/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-600 hover:text-blue-700 transition"
          >
            <FaFacebook />
          </a>
        </div>
      </motion.div>
    </section>
  );
};

export default About;

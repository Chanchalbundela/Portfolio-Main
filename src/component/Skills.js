import React from "react";
import { motion } from "framer-motion"; // ✨ Import Framer Motion
import {
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaReact,
  FaNodeJs,
  FaGitAlt,
  FaDatabase,
} from "react-icons/fa";
import { DiJavascript1, DiJava, DiGit } from "react-icons/di";
import {
  SiTailwindcss,
  SiRedux,
  SiExpress,
  SiMongodb,
  SiFirebase,
  SiBootstrap,
} from "react-icons/si";
import { MdOutlineTimer, MdPeople, MdWork } from "react-icons/md";
import { GiBrain, GiTeamIdea } from "react-icons/gi";
import { TbMessageChatbot } from "react-icons/tb";

const skillsData = [
  {
    category: "Technologies",
    skills: [
      { name: "HTML", icon: <FaHtml5 className="text-orange-600" />, desc: "Markup language for structuring web content." },
      { name: "CSS", icon: <FaCss3Alt className="text-blue-600" />, desc: "Stylesheet language for designing websites." },
      { name: "Tailwind CSS", icon: <SiTailwindcss className="text-cyan-500" />, desc: "Utility-first CSS framework for rapid design." },
      { name: "Bootstrap", icon: <SiBootstrap className="text-purple-600" />, desc: "Responsive CSS framework with ready-made components." },
      { name: "JavaScript", icon: <DiJavascript1 className="text-yellow-500" />, desc: "Programming language for dynamic web apps." },
      { name: "React", icon: <FaReact className="text-sky-500" />, desc: "Popular JS library for building UIs & SPAs." },
      { name: "Redux Toolkit", icon: <SiRedux className="text-purple-700" />, desc: "State management library for React apps." },
      { name: "Context API", icon: <FaReact className="text-sky-400" />, desc: "React feature for managing global state." },
      { name: "Node.js", icon: <FaNodeJs className="text-green-600" />, desc: "JavaScript runtime for backend development." },
      { name: "Express.js", icon: <SiExpress className="text-gray-700" />, desc: "Minimalist web framework for Node.js." },
      { name: "MongoDB", icon: <SiMongodb className="text-green-700" />, desc: "NoSQL database for modern applications." },
      { name: "Postman", icon: <FaDatabase className="text-orange-500" />, desc: "API testing and collaboration platform." },
      { name: "Java", icon: <DiJava className="text-red-600" />, desc: "Object-oriented programming language." },
      { name: "C", icon: <DiJavascript1 className="text-gray-600" />, desc: "General-purpose programming language." },
      { name: "Git", icon: <DiGit className="text-orange-600" />, desc: "Version control system for tracking changes." },
      { name: "GitHub", icon: <FaGitAlt className="text-black" />, desc: "Platform for hosting & collaborating on code." },
      { name: "Firebase", icon: <SiFirebase className="text-yellow-500" />, desc: "Google platform for hosting, auth & database." },
    ],
  },
  {
    category: "Soft Skills",
    skills: [
      { name: "Time Management", icon: <MdOutlineTimer className="text-blue-600" />, desc: "Ability to manage tasks effectively." },
      { name: "Communication", icon: <TbMessageChatbot className="text-green-600" />, desc: "Expressing ideas clearly & effectively." },
      { name: "Adaptability", icon: <GiBrain className="text-purple-600" />, desc: "Flexibility to handle new challenges." },
      { name: "Problem-solving", icon: <GiBrain className="text-red-500" />, desc: "Finding creative solutions to issues." },
      { name: "Teamwork", icon: <GiTeamIdea className="text-indigo-600" />, desc: "Collaborating effectively with others." },
      { name: "Leadership", icon: <MdPeople className="text-yellow-600" />, desc: "Guiding and motivating a team." },
      { name: "Work Ethic", icon: <MdWork className="text-gray-800" />, desc: "Commitment and dedication to tasks." },
    ],
  },
  {
    category: "Coursework",
    skills: [
      { name: "Introduction to Programming", icon: <FaDatabase className="text-blue-600" />, desc: "Fundamentals of programming concepts." },
      { name: "Data Structures", icon: <FaDatabase className="text-green-600" />, desc: "Organizing & storing data efficiently." },
      { name: "Object Oriented Programming", icon: <FaDatabase className="text-purple-600" />, desc: "Concepts of OOP like classes & objects." },
      { name: "Analysis and Design of Algorithms", icon: <FaDatabase className="text-orange-600" />, desc: "Study of efficient algorithm design." },
      { name: "Operating Systems", icon: <FaDatabase className="text-red-600" />, desc: "Understanding OS concepts and processes." },
      { name: "Database Management System", icon: <FaDatabase className="text-yellow-600" />, desc: "Managing relational databases & SQL." },
      { name: "Computer Networks", icon: <FaDatabase className="text-indigo-600" />, desc: "Principles of networking & protocols." },
    ],
  },
  {
    category: "Areas of Interest",
    skills: [
      { name: "Data Structures and Algorithms", icon: <GiBrain className="text-green-700" />, desc: "Solving problems using DSA techniques." },
      { name: "Competitive Programming", icon: <GiBrain className="text-orange-600" />, desc: "Coding challenges & algorithmic thinking." },
      { name: "Web Development", icon: <FaReact className="text-sky-500" />, desc: "Building full-stack applications." },
    ],
  },
];

const Skills = () => {
  return (
    <div
      id="Skills"
      className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-100 py-16 px-6"
    >
      <h1 className="text-center text-4xl font-extrabold text-blue-600 mb-12">
        MY SKILLS
      </h1>

      <div className="max-w-7xl mx-auto">
        {skillsData.map((section, index) => (
          <motion.div
            key={index}
            className="mb-14"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: index * 0.2 }}
          >
            <h2 className="text-2xl font-semibold text-gray-800 mb-6 border-l-4 border-blue-500 pl-3">
              {section.category}
            </h2>
            <ul className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {section.skills.map((skill, idx) => (
                <motion.li
                  key={idx}
                  className="flex flex-col items-center justify-center bg-white shadow-md rounded-xl p-6 text-center transition-transform transform hover:scale-105 hover:shadow-xl cursor-pointer"
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.5, delay: idx * 0.05 }}
                >
                  <div className="text-4xl mb-3 transition-colors duration-300 hover:text-blue-600">
                    {skill.icon}
                  </div>
                  <span className="text-gray-900 font-semibold text-lg">
                    {skill.name}
                  </span>
                  <p className="text-gray-600 text-sm mt-2">{skill.desc}</p>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default Skills;

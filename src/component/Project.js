import React from "react";
import { motion } from "framer-motion";
import eccomerce_website from "../image/eccomerce_website.png";
import devTinder_image from "../image/devTinder_image.png";
import hospital_management from "../image/hospital_management.png";
import crazyjump from "../image/crazyjump.png";
import whatsapp_web from "../image/whatsapp_web.png";

const projects = [
  {
    title: "whatsApp web clone",
    description:
      "whatsApp web clone is a real-time chat application that mimics the core functionalities of WhatsApp Web. It includes features like user authentication, real-time messaging, group chats, and media sharing, built using React for the frontend and Node.js with Socket.io for real-time communication.",
    link: "https://whatsapp-ui-xwlz.onrender.com",
    image: whatsapp_web,
    techStack: [
      "React",
      "Redux",
      "Tailwind CSS",
      "socket.io",
      "socket.io-client",
      "Node.js",
      "Express.js",
      "MongoDB",
    ],
  },
  {
    title: "EzziMart",
    description:
      "EzziMart is an e-commerce platform offering seamless shopping experiences. It features product search, user authentication, cart management, and responsive design. Built with React, Redux, Tailwind CSS, and integrated with a backend API for real-time data fetching.",
    link: "https://aesthetic-lolly-93638a.netlify.app",
    image: crazyjump,
    techStack: [
      "React",
      "Redux",
      "Tailwind CSS",
      "FakeStore API",
      "Node.js",
      "Express.js",
      "MongoDB",
    ],
  },
  {
    title: "DevTinder",
    description:
      "DevTender is a developer-centric application inspired by Tinder. It connects developers for collaboration, featuring user authentication, profile management, and interactive features such as sending and receiving requests.",
    link: "https://devtenderfrontend.onrender.com",
    image: devTinder_image,
    techStack: [
      "React",
      "NodeJS",
      "ExpressJS",
      "MongoDB",
      "Tailwind CSS",
      "AWS",
      "Socket.io",
    ],
  },
  {
    title: "MedCare",
    description:
      "MedCare is a healthcare platform that connects patients with doctors for online consultations, appointment scheduling, and medical advice. It offers a user-friendly interface, secure data management, and AI-driven health recommendations.",
    link: "https://medicalin.netlify.app",
    image: hospital_management,
    techStack: ["React", "NodeJS", "ExpressJS", "MongoDB", "Tailwind CSS"],
  },
  {
    title: "E-commerce Website",
    description:
      "A complete e-commerce solution with modern UI, cart functionality, and API integration for seamless online shopping.",
    link: "https://aesthetic-lolly-93638a.netlify.app",
    image: eccomerce_website,
    techStack: [
      "React",
      "Redux",
      "Tailwind CSS",
      "FakeStore API",
      "Node.js",
      "Express.js",
      "MongoDB",
    ],
  },
];

const Project = () => {
  return (
    <div id="Projects" className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-100 py-16 px-4 sm:px-6 lg:px-12">
      {/* Title */}
      <motion.h1
        initial={{ opacity: 0, y: -50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="text-center text-4xl font-extrabold text-blue-600 mb-12"
      >
        Major Projects
      </motion.h1>

      {/* Responsive Grid for Projects */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
        {projects.map((project, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: index * 0.1 }}
            viewport={{ once: true }}
            className="bg-white shadow-lg rounded-2xl overflow-hidden transform transition-all duration-500 hover:scale-105 hover:shadow-2xl hover:bg-blue-50 flex flex-col"
          >
            {/* Project Image */}
            <motion.div className="w-full bg-gray-100 flex justify-center items-center">
              <motion.img
                src={project.image}
                alt={project.title}
                initial={{ scale: 1.05 }}
                whileHover={{ scale: 1.1 }}
                transition={{ duration: 0.5 }}
                className="w-full max-h-[300px] object-contain"
              />
            </motion.div>

            {/* Project Details */}
            <div className="p-6 flex flex-col flex-grow">
              <h2 className="text-2xl font-bold text-gray-800 mb-3">
                {project.title}
              </h2>
              <p className="text-gray-600 mb-4">{project.description}</p>

              {/* Tech Stack */}
              <div className="mb-5">
                <h3 className="text-lg font-semibold text-gray-700">
                  Tech Stack:
                </h3>
                <ul className="flex flex-wrap gap-2 mt-2">
                  {project.techStack.map((tech, idx) => (
                    <li
                      key={idx}
                      className="px-3 py-1 text-sm bg-blue-100 text-blue-700 rounded-full hover:bg-blue-600 hover:text-white transition-all duration-300"
                    >
                      {tech}
                    </li>
                  ))}
                </ul>
              </div>

              {/* View Project Button */}
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-auto inline-block bg-blue-600 text-white py-2 px-6 rounded-lg hover:bg-blue-700 transition-all duration-300 text-center"
              >
                View Project
              </a>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default Project;

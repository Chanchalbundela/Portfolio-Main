import React from "react";

const minorProjects = [
  {
    title: "Portfolio Website",
    description:
      "A personal portfolio website showcasing my skills, projects, and contact details. Built using HTML, CSS, and JavaScript with a focus on responsive design.",
    link: "hhttps://spectacular-muffin-ef8726.netlify.app",
  },
  {
    title: "Converter Website",
    description:
      "A utility tool for unit conversions such as length, weight, and temperature. Developed with React and styled using Tailwind CSS.",
    link: "https://fanciful-taffy-b9d2d6.netlify.app/",
  },
  {
    title: "Password Generator",
    description:
      "A tool to generate strong, secure passwords with custom options like length and character types. Built with React and styled for simplicity.",
    link: "https://whimsical-dieffenbachia-80eab6.netlify.app",
  },
  {
    title: "FoodVill Website",
    description:
      "A visually appealing website for a fictional food delivery service. Includes responsive design and attractive visuals.",
    link: "https://lovely-monstera-d830af.netlify.app",
  },
  {
    title: "And More",
    description:
      "Explore additional projects on my GitHub for a diverse range of web development work.",
    link: "https://github.com/abhishek2002singh",
  },
];

const MinorProject = () => {
  return (
    <div id="Minor Projects" className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-100 shadow-md py-10 px-5">
      <h1 className="text-center text-4xl font-extrabold text-blue-600 mb-10">
        Minor Projects In React
      </h1>
      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3 max-w-7xl mx-auto">
        {minorProjects.map((project, index) => (
          <div
            key={index}
            className="bg-white shadow-md rounded-lg overflow-hidden transform transition-all duration-500 hover:scale-105 hover:shadow-xl hover:bg-blue-50"
          >
            <div className="p-6">
              <h2 className="text-2xl font-bold text-gray-800 mb-2">
                {project.title}
              </h2>
              <p className="text-gray-600 mb-4">{project.description}</p>
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition-all duration-300"
              >
                View Project
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MinorProject;

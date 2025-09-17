import React from "react";
import { motion } from "framer-motion"; // ✨ Import Framer Motion

const experiences = [
  {
    role: "Web Developer Intern",
    company: "CrazyJump Pvt. Ltd.",
    duration: "March 2025 – July 2025",
    certificate: "https://drive.google.com/file/d/1EUz5NOpsbQMjj22X0eBHlnksAzVpSNpU/view?usp=drive_link",
    points: [
      "Designed and implemented admin panel with user management system and role-based permissions.",
      "Developed RESTful APIs for admin operations including admin-permission, getAllOrder, and change status by admin.",
      "Integrated admin features for order management, withdrawal approvals, and product editing.",
    ],
    project: {
      name: "CrazyJump (E-commerce Platform)",
      link: "https://www.crazyjump.in",
      details: [
        "Contributed to the backend development of admin-user features like role-based permissions, order management, and withdrawal processes using Node.js and Express.",
        "Developed key functionalities including check-available-product, withdrawalApproval, admin see all withdrawal, addons management, notification system, user details, update user details, return policy from user end, and more ensuring smooth e-commerce operations.",
      ],
    },
  },
  {
    role: "Web Developer Intern",
    company: "Innomatics Research Labs",
    duration: "February 2023 – April 2023",
    points: [
      "Built IPL Prediction Platform with React.js and Tailwind CSS, attracting 500+ active users.",
      "Integrated third-party APIs for live match data, improving data accuracy by 99%.",
    ],
  },
];

const Experiences = () => {
  return (
    <div
      id="Experience"
      className="min-h-screen py-10 px-6 bg-gradient-to-br from-gray-50 to-blue-100"
    >
      <h1 className="text-center text-4xl font-extrabold text-blue-600 mb-12">
        Experiences
      </h1>

      <div className="max-w-5xl mx-auto space-y-10">
        {experiences.map((exp, index) => (
          <motion.div
            key={index}
            className="p-6 bg-white shadow-lg rounded-2xl hover:shadow-2xl transition duration-300"
            initial={{ opacity: 0, y: 50 }} // start hidden + below
            whileInView={{ opacity: 1, y: 0 }} // animate into place
            viewport={{ once: true, amount: 0.2 }} // triggers once when 20% visible
            transition={{ duration: 0.6, delay: index * 0.2 }} // stagger effect
          >
            {/* Role & Company */}
            <h2 className="text-xl font-bold text-gray-800">{exp.company}</h2>
            <p className="text-lg text-blue-600 font-semibold">{exp.role}</p>
            <p className="text-sm text-gray-500 mb-3">{exp.duration}</p>

            {/* Certificate link if available */}
            {exp.certificate && (
              <a
                href={exp.certificate}
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-500 text-sm underline hover:text-blue-700"
              >
                Certificate Link
              </a>
            )}

            {/* Points */}
            <ul className="list-disc list-inside mt-3 space-y-2 text-gray-700">
              {exp.points.map((point, i) => (
                <li key={i}>{point}</li>
              ))}
            </ul>

            {/* Project Section if available */}
            {exp.project && (
              <div className="mt-5">
                <h3 className="text-lg font-semibold text-gray-800">
                  {exp.project.name}
                </h3>
                {exp.project.link && (
                  <a
                    href={exp.project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-500 text-sm underline hover:text-blue-700"
                  >
                    Live Demo
                  </a>
                )}
                <ul className="list-disc list-inside mt-2 space-y-2 text-gray-700">
                  {exp.project.details.map((detail, j) => (
                    <li key={j}>{detail}</li>
                  ))}
                </ul>
              </div>
            )}
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default Experiences;

import React from "react";
import { motion } from "framer-motion";

const educationData = [
  {
    title: "Graduation (B.Tech)",
    institution: "Dr. Ram Manohar Lohia Avadh University, Faizabad",
    duration: "2021 – 2025",
    score: "70.5%",
    description:
      "Pursuing B.Tech in Computer Science and Engineering with a focus on continuous learning and growth in the tech field.",
    color: "bg-yellow-300",
  },
  {
    title: "Higher Secondary Education",
    institution:
      "Seth Ram Abhilash Intermediate College, Sahlolwa Siktahiya, Karchhana, Prayagraj",
    duration: "2018 – 2019",
    score: "67.8%",
    description:
      "Completed intermediate education with a strong emphasis on academic excellence.",
    color: "bg-orange-200",
  },
  {
    title: "Secondary Education",
    institution: "Shri Ram Paramhash Balika Inter College",
    duration: "2017 – 2018",
    score: "Completed",
    description: "Successfully completed secondary education.",
    color: "bg-blue-200",
  },
];

const Education = () => {
  return (
    <div id="Education" className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-100 py-16 px-6">
      <motion.h1
        initial={{ opacity: 0, y: -50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="text-center text-4xl font-extrabold text-gray-900 mb-12"
      >
        MY EDUCATION
      </motion.h1>

      <div className="relative max-w-5xl mx-auto">
        {/* Vertical timeline line */}
        <motion.div
          initial={{ height: 0 }}
          whileInView={{ height: "100%" }}
          transition={{ duration: 1.2, ease: "easeInOut" }}
          viewport={{ once: true }}
          className="absolute left-1/2 top-0 transform -translate-x-1/2 w-1 bg-gradient-to-b from-blue-400 to-yellow-400 rounded-full"
        ></motion.div>

        <div className="space-y-12">
          {educationData.map((edu, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: index % 2 === 0 ? -100 : 100 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              viewport={{ once: true }}
              className={`relative flex items-center w-full ${
                index % 2 === 0 ? "justify-start" : "justify-end"
              }`}
            >
              {/* Card */}
              <div
                className={`w-full sm:w-5/12 p-6 rounded-2xl shadow-md ${edu.color}`}
              >
                <h2 className="text-xl font-bold text-gray-900">{edu.title}</h2>
                <p className="text-gray-800 font-medium">{edu.institution}</p>
                <p className="text-sm text-gray-600 mb-1">{edu.duration}</p>
                <p className="text-sm text-gray-600 mb-2">Score: {edu.score}</p>
                <p className="text-gray-700">{edu.description}</p>
              </div>

              {/* Circle marker */}
              <motion.div
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                viewport={{ once: true }}
                className="absolute left-1/2 transform -translate-x-1/2 w-6 h-6 bg-blue-600 rounded-full border-4 border-white"
              ></motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Education;

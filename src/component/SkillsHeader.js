import React from "react";

const skillsData = [
  {
    category: "Languages",
    skills: ["C++", "C", "Java", "JavaScript", "SQL"],
    icon: "💻",
  },
  {
    category: "Developer Tools",
    skills: ["Git", "GitHub", "GitHub Desktop", "Postman"],
    icon: "🛠️",
  },
  {
    category: "Frameworks",
    skills: ["HTML", "CSS", "ReactJS", "Redux", "Context API", "RESTful APIs", "NodeJs", "ExpressJS", "AWS"],
    icon: "🚀",
  },
  {
    category: "Cloud/Databases",
    skills: ["MongoDB", "Firebase"],
    icon: "☁️",
  },
];

const SkillsHeader = () => {
  return (
    <div className="bg-gray-100 min-h-screen p-6 flex flex-col items-center">
      <h2 className="text-3xl font-bold text-gray-800 mb-6">My Skills</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6">
        {skillsData.map((item, index) => (
          <div
            key={index}
            className="bg-white shadow-md p-6 rounded-lg border-l-4 border-blue-500 transition-transform transform hover:scale-105"
          >
            <h3 className="text-xl font-semibold text-gray-700 flex items-center">
              {item.icon} <span className="ml-2">{item.category}</span>
            </h3>
            <ul className="mt-3">
              {item.skills.map((skill, idx) => (
                <li
                  key={idx}
                  className="inline-block bg-blue-100 text-blue-800 text-sm font-medium px-3 py-1 m-1 rounded-full"
                >
                  {skill}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SkillsHeader;

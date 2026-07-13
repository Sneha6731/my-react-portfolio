import React from 'react';

const skillCategories = [
  {
    title: "Core Programming & DSA",
    skills: ["Java", "Data Structures & Algorithms", "Object-Oriented Programming (OOPs)"]
  },
  {
    title: "Web & Full-Stack Development",
    skills: ["MongoDB", "Express.js", "React.js", "Node.js (MERN)", "Java Spring Boot"]
  },
  {
    title: "Databases & Tools",
    skills: ["MySQL", "MongoDB Atlas", "Git & GitHub", "VS Code"]
  },
  {
    title: "Emerging Technologies",
    skills: ["Machine Learning Foundations", "Generative AI", "RAG Pipelines", "Ollama"]
  }
];

export default function Skills() {
  return (
    <section id="skills" className="py-20 bg-white px-4">
      <div className="max-w-6xl mx-auto">
        {/* Section Title */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-950">
            Technical Skillset
          </h2>
          <p className="text-gray-500 mt-3 max-w-xl mx-auto">
            A comprehensive overview of tools, languages, and frameworks I work with as a Computer Science student.
          </p>
        </div>

        {/* Skills Categories Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {skillCategories.map((category, index) => (
            <div 
              key={index} 
              className="border border-gray-100 bg-gray-50 rounded-xl p-6 shadow-sm hover:border-blue-200 hover:bg-white transition-all duration-300"
            >
              {/* Category Title */}
              <h3 className="font-bold text-gray-900 text-lg border-b border-gray-200 pb-3 mb-4">
                {category.title}
              </h3>
              
              {/* Skills List inside Category */}
              <ul className="space-y-2.5">
                {category.skills.map((skill, idx) => (
                  <li key={idx} className="flex items-center text-gray-700 text-sm font-medium">
                    <span className="w-2 h-2 rounded-full bg-blue-500 mr-2.5"></span>
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
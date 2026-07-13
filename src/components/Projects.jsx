import React from 'react';

const myProjects = [
  {
    title: "AI-Powered Resume Analyzer",
    description: "Developed an intelligent system using GenAI & Retrieval-Augmented Generation (RAG) pipelines. Integrates Hugging Face models and local Large Language Models via Ollama to parse, score, and provide real-time feedback on engineering resumes against target job descriptions.",
    tags: ["GenAI", "RAG Pipeline", "Ollama", "Hugging Face", "Python"],
    githubLink: "#",
    liveLink: "#"
  },
  {
    title: "Full-Stack Job Portal Ecosystem",
    description: "Built a production-grade job recruitment platform using the MERN stack (MongoDB, Express, React, Node.js) combined with a robust Java Spring Boot backend service. Features secure JWT authentication, relational schemas via Atlas, and advanced role-based dashboards.",
    tags: ["MERN Stack", "Spring Boot", "Java", "MongoDB Atlas"],
    githubLink: "#",
    liveLink: "#"
  }
];

export default function Projects() {
  return (
    <section id="projects" className="py-20 bg-gray-50 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Section Heading */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-950">
            Featured Technical Projects
          </h2>
          <p className="text-gray-500 mt-3 max-w-xl mx-auto">
            Academic and independent projects showcasing full-stack capabilities, backend architecture, and intelligent systems.
          </p>
        </div>

        {/* Projects Grid Layout */}
        <div className="grid md:grid-cols-2 gap-8">
          {myProjects.map((project, index) => (
            <div 
              key={index} 
              className="bg-white border border-gray-100 rounded-xl shadow-sm p-6 hover:shadow-md transition-all duration-300 flex flex-col justify-between group transform hover:-translate-y-1"
            >
              <div>
                {/* Project Title */}
                <h3 className="text-xl font-bold text-gray-900 group-hover:text-blue-600 transition-colors">
                  {project.title}
                </h3>
                
                {/* Project Description */}
                <p className="text-gray-600 mt-3 text-sm leading-relaxed">
                  {project.description}
                </p>
                
                {/* Tech Stack Badges */}
                <div className="flex flex-wrap gap-2 mt-6">
                  {project.tags.map((tag, idx) => (
                    <span 
                      key={idx} 
                      className="bg-blue-50 text-blue-700 text-xs font-medium px-2.5 py-1 rounded"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Action Links */}
              <div className="mt-8 pt-4 border-t border-gray-50 flex items-center justify-between">
                <a 
                  href={project.githubLink} 
                  className="text-sm font-semibold text-gray-700 hover:text-blue-600 transition-colors flex items-center gap-1"
                >
                  Code Repository &rarr;
                </a>
                <a 
                  href={project.liveLink} 
                  className="text-sm font-semibold text-blue-600 hover:text-blue-700 transition-colors"
                >
                  Live Demo
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
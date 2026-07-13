import React from 'react';

export default function Hero() {
  return (
    <section id="about" className="pt-32 pb-20 bg-gradient-to-b from-blue-50 to-white px-4">
      <div className="max-w-4xl mx-auto text-center">
        {/* Badge */}
        <span className="bg-blue-100 text-blue-800 text-sm font-semibold px-4 py-1.5 rounded-full uppercase tracking-wider">
          Aspirational Software & ML Engineer
        </span>
        
        {/* Main Heading */}
        <h1 className="text-4xl md:text-6xl font-extrabold text-gray-900 mt-6 tracking-tight leading-tight">
          Hi, I am a <span className="text-blue-600">Computer Science Student</span> & Developer
        </h1>
        
        {/* Short Bio */}
        <p className="text-lg md:text-xl text-gray-600 mt-6 max-w-2xl mx-auto leading-relaxed">
          Building scalable backend systems, exploring full-stack engineering, and designing intelligent machine learning models. Ready for internships and core technical roles.
        </p>
        
        {/* Call to Action Buttons */}
        <div className="mt-10 flex flex-col sm:flex-row justify-center gap-4">
          <a 
            href="#projects" 
            className="bg-blue-600 text-white px-8 py-3.5 rounded-lg font-medium shadow-lg hover:bg-blue-700 transition-all transform hover:-translate-y-0.5 text-center"
          >
            View My Projects
          </a>
          <a 
            href="#contact" 
            className="bg-white text-gray-800 border border-gray-200 px-8 py-3.5 rounded-lg font-medium shadow-sm hover:bg-gray-50 transition-all text-center"
          >
            Let's Connect
          </a>
        </div>
      </div>
    </section>
  );
}
import React, { useState } from 'react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed w-full z-50 bg-white shadow-md border-b border-gray-100">
      <div className="max-w-6xl mx-auto px-4 py-4 flex justify-between items-center">
        {/* Logo / Name */}
        <div className="text-xl font-bold text-blue-600 tracking-wide cursor-pointer">
          DevPortfolio
        </div>
        
        {/* Desktop Links */}
        <div className="hidden md:flex space-x-8 items-center font-medium text-gray-600">
          <a href="#about" className="hover:text-blue-600 transition-colors">About</a>
          <a href="#projects" className="hover:text-blue-600 transition-colors">Projects</a>
          <a href="#skills" className="hover:text-blue-600 transition-colors">Skills</a>
          <a href="#contact" className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition-colors">
            Contact Me
          </a>
        </div>

        {/* Mobile Hamburger Button */}
        <div className="md:hidden">
          <button 
            onClick={() => setIsOpen(!isOpen)} 
            className="text-gray-600 focus:outline-none text-2xl"
          >
            {isOpen ? '✕' : '☰'}
          </button>
        </div>
      </div>
      
      {/* Mobile Menu Dropdown */}
      {isOpen && (
        <div className="md:hidden bg-white border-b border-gray-100 px-4 pt-2 pb-4 space-y-3 flex flex-col font-medium shadow-inner">
          <a href="#about" onClick={() => setIsOpen(false)} className="text-gray-600 py-1">About</a>
          <a href="#projects" onClick={() => setIsOpen(false)} className="text-gray-600 py-1">Projects</a>
          <a href="#skills" onClick={() => setIsOpen(false)} className="text-gray-600 py-1">Skills</a>
          <a href="#contact" onClick={() => setIsOpen(false)} className="bg-blue-600 text-white text-center px-4 py-2 rounded-md">
            Contact Me
          </a>
        </div>
      )}
    </nav>
  );
}
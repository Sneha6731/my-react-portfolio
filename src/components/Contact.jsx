import React from 'react';

export default function Contact() {
  return (
    <section id="contact" className="py-20 bg-gray-50 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Heading */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-950">
            Get In Touch
          </h2>
          <p className="text-gray-500 mt-2">
            Have an opportunity, a project partnership, or just want to say hi? Drop a message!
          </p>
        </div>

        {/* Contact Form Container */}
        <div className="bg-white border border-gray-100 rounded-2xl shadow-sm p-8 max-w-xl mx-auto">
          <form onSubmit={(e) => e.preventDefault()} className="space-y-5">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1.5">Your Name</label>
              <input 
                type="text" 
                placeholder="John Doe"
                className="w-full px-4 py-2.5 rounded-lg border border-gray-200 focus:outline-none focus:border-blue-500 text-sm transition-colors"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1.5">Email Address</label>
              <input 
                type="email" 
                placeholder="john@example.com"
                className="w-full px-4 py-2.5 rounded-lg border border-gray-200 focus:outline-none focus:border-blue-500 text-sm transition-colors"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1.5">Message</label>
              <textarea 
                rows="4" 
                placeholder="Type your message here..."
                className="w-full px-4 py-2.5 rounded-lg border border-gray-200 focus:outline-none focus:border-blue-500 text-sm transition-colors"
              ></textarea>
            </div>
            <button 
              type="submit"
              className="w-full bg-blue-600 text-white font-medium py-3 rounded-lg hover:bg-blue-700 transition-colors shadow-sm"
            >
              Send Message
            </button>
          </form>
        </div>

        {/* Footer Links */}
        <div className="mt-16 pt-8 border-t border-gray-200 text-center text-sm text-gray-500">
          <p className="font-medium text-gray-700 mb-4">Connect Professionally</p>
          <div className="flex justify-center space-x-6 mb-6">
            <a href="#" className="hover:text-blue-600 transition-colors font-medium">GitHub</a>
            <a href="#" className="hover:text-blue-600 transition-colors font-medium">LinkedIn</a>
            <a href="#" className="hover:text-blue-600 transition-colors font-medium">Email</a>
          </div>
          <p>&copy; {new Date().getFullYear()} DevPortfolio. All rights reserved.</p>
        </div>
      </div>
    </section>
  );
}
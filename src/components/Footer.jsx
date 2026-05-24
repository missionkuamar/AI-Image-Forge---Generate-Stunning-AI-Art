import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-netflix-dark/90 border-t border-gray-800 mt-12 py-8 px-4 md:px-12">
      <div className="max-w-6xl mx-auto">
        <div className="flex justify-center gap-6 mb-6">
          <i className="fa-brands fa-facebook text-gray-500 hover:text-gray-300 cursor-pointer text-xl"></i>
          <i className="fa-brands fa-instagram text-gray-500 hover:text-gray-300 cursor-pointer text-xl"></i>
          <i className="fa-brands fa-twitter text-gray-500 hover:text-gray-300 cursor-pointer text-xl"></i>
          <i className="fa-brands fa-youtube text-gray-500 hover:text-gray-300 cursor-pointer text-xl"></i>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-xs text-gray-500">
          <a href="#" className="hover:underline">Audio Description</a>
          <a href="#" className="hover:underline">Investor Relations</a>
          <a href="#" className="hover:underline">Legal Notices</a>
          <a href="#" className="hover:underline">Cookie Preferences</a>
          <a href="#" className="hover:underline">Help Center</a>
          <a href="#" className="hover:underline">Jobs</a>
          <a href="#" className="hover:underline">Privacy</a>
          <a href="#" className="hover:underline">Corporate Information</a>
        </div>
        <div className="text-center text-gray-600 text-xs mt-6">
          © 2024 Stream Vibe - Netflix Clone UI Demo
        </div>
      </div>
    </footer>
  );
};

export default Footer;
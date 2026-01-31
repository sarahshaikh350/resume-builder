import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FaBars, FaTimes } from 'react-icons/fa';

const Header = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="bg-gray-900 text-white shadow-lg sticky top-0 z-50">
      <div className="container mx-auto flex justify-between items-center p-4 md:p-6">

        <h1 className="text-3xl md:text-4xl font-extrabold text-teal-400">
          Resume Builder
        </h1>


        <nav className="hidden md:flex space-x-6">
          <Link
            to="/dashboard"
            className="px-4 py-2 rounded-md hover:bg-teal-400 hover:text-gray-900 transition-all duration-300 font-medium"
          >
            Dashboard
          </Link>
          <Link
            to="/login"
            className="px-4 py-2 rounded-md hover:bg-teal-400 hover:text-gray-900 transition-all duration-300 font-medium"
          >
            Login
          </Link>
         
        </nav>

        <button
          className="md:hidden text-2xl"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <FaTimes /> : <FaBars />}
        </button>
      </div>

      {mobileMenuOpen && (
        <div className="md:hidden bg-gray-800 p-4 space-y-2">
          <Link
            to="/dashboard"
            className="block px-4 py-2 rounded-md hover:bg-teal-400 hover:text-gray-900 transition-all duration-300"
            onClick={() => setMobileMenuOpen(false)}
          >
            Dashboard
          </Link>
          <Link
            to="/login"
            className="block px-4 py-2 rounded-md hover:bg-teal-400 hover:text-gray-900 transition-all duration-300"
            onClick={() => setMobileMenuOpen(false)}
          >
            Login
          </Link>
          
        </div>
      )}
    </header>
  );
};

export default Header;

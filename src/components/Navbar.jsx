
import React, { useState } from 'react'

function Navbar() {

  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <nav className="relative w-full flex items-center justify-between px-6 md:px-10 py-5 bg-white shadow-sm sticky top-0 z-50">

      {/* University Logo */}
     <div className="flex items-center">
  <p className="text-xl font-bold text-indigo-900">
    ATLAS SkillTech University
  </p>
</div>

      {/* Desktop Navigation Links */}
      <div className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-700">
        <a href="#about">About ATLAS</a>
        <a href="#why">Why ATLAS</a>
        <a href="#programs">Programs</a>
        <a href="#admissions">Admissions</a>
        <a href="#rankings">Rankings</a>
        <a href="#faq">FAQs</a>
        <a href="#contact">Contact</a>
      </div>

      {/* Mobile Menu Button */}
      <button
        onClick={() => setMenuOpen(!menuOpen)}
        className="md:hidden text-2xl text-indigo-900"
        aria-label="Toggle navigation menu"
        aria-expanded={menuOpen}
      >
        {menuOpen ? '✕' : '☰'}
      </button>

      {/* Mobile Dropdown Menu */}
      {menuOpen && (
        <div className="absolute top-full right-4 bg-white shadow-lg rounded-lg p-5 flex flex-col gap-5 w-56 md:hidden">

          <a href="#about" onClick={() => setMenuOpen(false)}>About ATLAS</a>
          <a href="#why" onClick={() => setMenuOpen(false)}>Why ATLAS</a>
          <a href="#programs" onClick={() => setMenuOpen(false)}>Programs</a>
          <a href="#admissions" onClick={() => setMenuOpen(false)}>Admissions</a>
          <a href="#rankings" onClick={() => setMenuOpen(false)}>Rankings</a>
          <a href="#faq" onClick={() => setMenuOpen(false)}>FAQs</a>
          <a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a>

          <button
            onClick={() => setMenuOpen(false)}
            className="bg-indigo-900 text-white px-5 py-2 rounded-md hover:bg-indigo-700 transition"
          >
            Apply Now
          </button>

        </div>
      )}

      {/* Desktop Apply Button */}
      <button className="hidden md:block bg-indigo-900 text-white px-6 py-3 rounded-md hover:bg-indigo-700 transition">
        Apply Now
      </button>

    </nav>
  )
}

export default Navbar

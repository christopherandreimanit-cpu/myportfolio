"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { FaGithub } from "react-icons/fa";

export default function Projects() {
  const [darkMode, setDarkMode] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme === "dark") setDarkMode(true);
    setMounted(true);
  }, []);

  const handleTheme = () => {
    const newMode = !darkMode;
    setDarkMode(newMode);
    localStorage.setItem("theme", newMode ? "dark" : "light");
  };

  if (!mounted) return null;

  const pageBg = darkMode ? "bg-gray-900 text-white" : "bg-gray-50 text-gray-900";
  const textMuted = darkMode ? "text-gray-400" : "text-gray-600";
  const cardBg = darkMode ? "bg-gray-800 border-gray-700" : "bg-white border-gray-200";

  return (
    <div className={`min-h-screen font-sans transition-all duration-300 ${pageBg}`}>
      {/* ... rest of your projects page content stays exactly the same ... */}
      <div className="flex justify-between items-center px-8 py-6 max-w-6xl mx-auto">
        <Link href="/" className="text-xl font-bold">My Portfolio.</Link>
        <div className="flex gap-4 items-center">
          <Link href="/" className="text-[13px] font-medium hover:text-blue-500 transition-colors">Home</Link>
          <Link href="/about" className="text-[13px] font-medium hover:text-blue-500 transition-colors">About</Link>
          <Link href="/projects" className="text-[13px] font-medium text-blue-500">Projects</Link>
          <Link href="/skills" className="text-[13px] font-medium hover:text-blue-500 transition-colors">Skills</Link>
          <Link href="/contact" className="text-[13px] font-medium hover:text-blue-500 transition-colors">Contact</Link>
          
          <a href="https://github.com/christopherandreimanit-cpu" target="_blank" rel="noopener noreferrer" className="text-[13px] font-medium hover:text-blue-500 transition-colors flex items-center gap-1">
            <FaGithub className="text-base" /> GitHub
          </a>

          <button onClick={handleTheme} className={`px-3 py-1.5 text-[13px] rounded border ${darkMode ? 'border-gray-600 hover:bg-gray-800' : 'border-gray-300 hover:bg-gray-200'}`}>
            {darkMode ? "Switch to Light" : "Switch to Dark"}
          </button>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-8 pt-16 pb-12">
        <h2 className="text-4xl font-extrabold mb-4">My Projects</h2>
        <p className={`text-lg mb-12 ${textMuted}`}>Here are some of the things I've been working on.</p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className={`p-6 rounded-lg border ${cardBg}`}>
            <h3 className="text-xl font-bold mb-2">Inventory System</h3>
            <p className={`text-sm mb-4 ${textMuted}`}>A simple web portal for tracking local store inventory using PHP and MySQL.</p>
            <span className="text-xs font-bold text-blue-500 uppercase tracking-wide">Web App</span>
          </div>

          <div className={`p-6 rounded-lg border ${cardBg}`}>
            <h3 className="text-xl font-bold mb-2">Student Portal</h3>
            <p className={`text-sm mb-4 ${textMuted}`}>A front-end UI built with React and Tailwind to help students check their grades.</p>
            <span className="text-xs font-bold text-blue-500 uppercase tracking-wide">Front-end</span>
          </div>

          <div className={`p-6 rounded-lg border ${cardBg}`}>
            <h3 className="text-xl font-bold mb-2">Weather App</h3>
            <p className={`text-sm mb-4 ${textMuted}`}>A small project that fetches live weather data using a public API.</p>
            <span className="text-xs font-bold text-blue-500 uppercase tracking-wide">API</span>
          </div>
        </div>
      </div>
    </div>
  );
}
"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { FaGithub } from "react-icons/fa";

export default function Home() {
  const [darkMode, setDarkMode] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    // Check local storage before showing the page
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme === "dark") setDarkMode(true);
    setMounted(true);
  }, []);

  const handleTheme = () => {
    const newMode = !darkMode;
    setDarkMode(newMode);
    localStorage.setItem("theme", newMode ? "dark" : "light");
  };

  if (!mounted) return null; // Prevents the flicker

  const pageBg = darkMode ? "bg-gray-900 text-white" : "bg-gray-50 text-gray-900";
  const textMuted = darkMode ? "text-gray-400" : "text-gray-600";

  return (
    <div className={`min-h-screen font-sans transition-all duration-300 ${pageBg}`}>
      {/* ... rest of your home page content stays exactly the same ... */}
      <div className="flex justify-between items-center px-8 py-6 max-w-6xl mx-auto">
        <Link href="/" className="text-xl font-bold">My Portfolio.</Link>
        <div className="flex gap-4 items-center">
          <Link href="/" className="text-[13px] font-medium hover:text-blue-500 transition-colors">Home</Link>
          <Link href="/about" className="text-[13px] font-medium hover:text-blue-500 transition-colors">About</Link>
          <Link href="/projects" className="text-[13px] font-medium hover:text-blue-500 transition-colors">Projects</Link>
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

      <div className="max-w-4xl mx-auto px-8 pt-24 pb-12 flex flex-col items-start justify-center min-h-[75vh]">
        <span className="text-blue-500 font-semibold mb-3 tracking-wide">Hello, I am</span>
        <h2 className="text-6xl font-extrabold mb-4">Christopher Andrei Manit</h2>
        <h3 className={`text-xl font-medium mb-6 ${textMuted}`}>IT Student & Developer</h3>
        <p className={`text-lg max-w-md leading-relaxed mb-10 ${textMuted}`}>
          Turning ideas into web solutions. Learning and building every day.
        </p>
        <Link href="/projects" className={`inline-block px-6 py-3 rounded font-bold transition-transform hover:-translate-y-1 ${darkMode ? 'bg-white text-black' : 'bg-black text-white'}`}>
          View My Projects
        </Link>
      </div>
    </div>
  );
}
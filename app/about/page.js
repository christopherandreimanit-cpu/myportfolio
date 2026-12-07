"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { FaGithub } from "react-icons/fa";

export default function About() {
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
      {/* ... rest of your about page content stays exactly the same ... */}
      <div className="flex justify-between items-center px-8 py-6 max-w-6xl mx-auto">
        <Link href="/" className="text-xl font-bold">My Portfolio.</Link>
        <div className="flex gap-4 items-center">
          <Link href="/" className="text-[13px] font-medium hover:text-blue-500 transition-colors">Home</Link>
          <Link href="/about" className="text-[13px] font-medium text-blue-500">About</Link>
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

      <div className="max-w-4xl mx-auto px-8 pt-16 pb-12">
        <h2 className="text-4xl font-extrabold mb-8">About Me</h2>

        <div className={`p-8 rounded-lg border mb-8 ${cardBg}`}>
          <h3 className="text-2xl font-bold mb-4">Background</h3>
          <p className={`text-lg leading-relaxed mb-4 ${textMuted}`}>
            I am a BS Information Technology student at Holy Cross of Davao College.
          </p>
          <p className={`text-lg leading-relaxed ${textMuted}`}>
            I started with plain HTML and CSS, and now I'm learning React and Tailwind CSS to build cleaner and more interactive interfaces.
          </p>
        </div>

        <div className={`p-8 rounded-lg border ${cardBg}`}>
          <h3 className="text-2xl font-bold mb-4">Education</h3>
          <div className="mb-4">
            <h4 className="text-xl font-semibold">BS Information Technology</h4>
            <p className={`text-sm mt-1 ${textMuted}`}>Holy Cross of Davao College</p>
          </div>
        </div>
      </div>
    </div>
  );
}
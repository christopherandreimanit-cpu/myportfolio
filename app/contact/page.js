"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { FaGithub } from "react-icons/fa";

export default function Contact() {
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
  const inputBg = darkMode ? "bg-gray-700 border-gray-600 text-white" : "bg-white border-gray-300 text-gray-900";

  return (
    <div className={`min-h-screen font-sans transition-all duration-300 ${pageBg}`}>
      {/* ... rest of your contact page content stays exactly the same ... */}
      <div className="flex justify-between items-center px-8 py-6 max-w-6xl mx-auto">
        <Link href="/" className="text-xl font-bold">My Portfolio.</Link>
        <div className="flex gap-4 items-center">
          <Link href="/" className="text-[13px] font-medium hover:text-blue-500 transition-colors">Home</Link>
          <Link href="/about" className="text-[13px] font-medium hover:text-blue-500 transition-colors">About</Link>
          <Link href="/projects" className="text-[13px] font-medium hover:text-blue-500 transition-colors">Projects</Link>
          <Link href="/skills" className="text-[13px] font-medium hover:text-blue-500 transition-colors">Skills</Link>
          <Link href="/contact" className="text-[13px] font-medium text-blue-500">Contact</Link>
          
          <a href="https://github.com/christopherandreimanit-cpu" target="_blank" rel="noopener noreferrer" className="text-[13px] font-medium hover:text-blue-500 transition-colors flex items-center gap-1">
            <FaGithub className="text-base" /> GitHub
          </a>

          <button onClick={handleTheme} className={`px-3 py-1.5 text-[13px] rounded border ${darkMode ? 'border-gray-600 hover:bg-gray-800' : 'border-gray-300 hover:bg-gray-200'}`}>
            {darkMode ? "Switch to Light" : "Switch to Dark"}
          </button>
        </div>
      </div>

      <div className="max-w-2xl mx-auto px-8 pt-16 pb-12">
        <h2 className="text-4xl font-extrabold mb-4">Contact Me</h2>
        <p className={`text-lg mb-8 ${textMuted}`}>Feel free to reach out for collaborations or just a friendly hello.</p>

        <div className={`p-8 rounded-lg border ${cardBg}`}>
          <form className="flex flex-col gap-4">
            <div>
              <label className="block text-sm font-medium mb-1">Name</label>
              <input type="text" className={`w-full px-4 py-2 rounded border focus:outline-none focus:border-blue-500 ${inputBg}`} placeholder="Your name" />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Email</label>
              <input type="email" className={`w-full px-4 py-2 rounded border focus:outline-none focus:border-blue-500 ${inputBg}`} placeholder="your@email.com" />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Message</label>
              <textarea rows="4" className={`w-full px-4 py-2 rounded border focus:outline-none focus:border-blue-500 ${inputBg}`} placeholder="How can I help you?"></textarea>
            </div>
            <button type="button" className={`mt-2 px-6 py-3 rounded font-bold transition-transform hover:-translate-y-1 ${darkMode ? 'bg-white text-black' : 'bg-black text-white'}`}>
              Send Message
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
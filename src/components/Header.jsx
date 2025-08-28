import React from "react";

export default function Header() {
  return (
    <header className="w-full bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 text-white p-5 rounded-b-2xl shadow-md">
      <div className="max-w-5xl mx-auto flex items-center justify-between">
        {/* Left Section */}
        <h1 className="text-2xl md:text-3xl font-bold tracking-wide">
          🚀 JSON Parser
        </h1>

        {/* Right Section */}
        <span className="text-xs md:text-sm opacity-80">
          React + Tailwind
        </span>
      </div>
    </header>
  );
}

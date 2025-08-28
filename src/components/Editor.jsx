import React from "react";

export default function Editor({ value, onChange, placeholder }) {
  return (
    <div className="flex-1 min-h-[250px] max-h-[480px] flex flex-col border rounded-xl shadow-md overflow-hidden bg-gradient-to-b from-gray-50 to-white">
      {/* Header / Title bar */}
      <div className="flex items-center justify-between px-3 py-2 bg-gray-100 border-b text-xs font-semibold text-gray-600">
        <span>JSON Editor</span>
        <span className="text-[10px] text-gray-400">Editable</span>
      </div>

      {/* Textarea */}
      <textarea
        className="flex-1 w-full p-4 text-sm font-mono resize-none outline-none bg-transparent
                   focus:ring-2 focus:ring-blue-400 focus:outline-none
                   scrollbar-thin scrollbar-thumb-gray-300 scrollbar-track-gray-100"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
      />
    </div>
  );
}

import React from "react";

export default function Output({ parsed, validation }) {
  return (
    <div className="mt-4 flex flex-col border rounded-xl shadow-md overflow-hidden bg-gradient-to-b from-gray-50 to-white">
      {/* Header / Title bar */}
      <div className="flex items-center justify-between px-3 py-2 bg-gray-100 border-b text-xs font-semibold text-gray-600">
        <span>Preview & Validation</span>
        <span
          className={`px-2 py-0.5 rounded-full text-[10px] font-medium ${
            validation === "Valid"
              ? "bg-green-100 text-green-600 border border-green-300"
              : "bg-red-100 text-red-600 border border-red-300"
          }`}
        >
          {validation}
        </span>
      </div>

      {/* Parsed JSON Preview */}
      <pre
        className="flex-1 min-h-[200px] p-4 bg-gray-50 text-sm font-mono overflow-auto
                   scrollbar-thin scrollbar-thumb-gray-300 scrollbar-track-gray-100"
      >
        {parsed}
      </pre>
    </div>
  );
}

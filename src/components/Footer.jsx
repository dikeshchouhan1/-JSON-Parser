import React from "react";
import { Lightbulb } from "lucide-react"; // ✅ nice icon

export default function Footer() {
  return (
    <footer className="mt-10 border-t border-gray-200 pt-4 text-center">
      <div className="flex justify-center items-center gap-2 text-sm text-gray-600">
        <Lightbulb className="w-4 h-4 text-yellow-500" />
        <span>
          Tip: Use the{" "}
          <span className="font-semibold text-indigo-600">
            “Load Sample (API)”
          </span>{" "}
          button to fetch example JSON from JSONPlaceholder.
        </span>
      </div>
      <div className="mt-2 text-xs text-gray-400">
        Built with <span className="text-pink-500">React</span> +{" "}
        <span className="text-sky-500">TailwindCSS</span>
      </div>
    </footer>
  );
}

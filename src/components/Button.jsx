import React from "react";

export default function Button({
  children,
  onClick,
  variant = "primary",
  disabled = false,
  className = "",
}) {
  const base =
    "flex items-center justify-center gap-2 px-5 py-2.5 font-medium rounded-xl shadow-md transition-all duration-200 active:scale-95";

  const variants = {
    primary:
      "bg-gradient-to-r from-blue-600 to-blue-500 text-white hover:from-blue-700 hover:to-blue-600",
    secondary:
      "bg-gray-100 border border-gray-300 text-gray-700 hover:bg-gray-200 hover:text-gray-900",
    danger:
      "bg-gradient-to-r from-red-500 to-red-400 text-white hover:from-red-600 hover:to-red-500",
    success:
      "bg-gradient-to-r from-green-500 to-green-400 text-white hover:from-green-600 hover:to-green-500",
  };

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`${base} ${variants[variant]} ${
        disabled ? "opacity-50 cursor-not-allowed" : ""
      } ${className}`}
    >
      {children}
    </button>
  );
}

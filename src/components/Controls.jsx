// src/components/Controls.jsx
import React from "react";
import Button from "./Button";

export default function Controls({ jsonText, setJsonText, setParsed, setValidation }) {
  // Beautify
  const handleBeautify = () => {
    try {
      const parsed = JSON.parse(jsonText);
      const pretty = JSON.stringify(parsed, null, 2);
      setJsonText(pretty);
      setParsed(pretty);
      setValidation({ msg: "✅ Beautified successfully!", type: "success" });
    } catch {
      setValidation({ msg: "❌ Invalid JSON for beautify", type: "error" });
    }
  };

  // Validate
  const handleValidate = () => {
    try {
      JSON.parse(jsonText);
      setValidation({ msg: "✅ JSON is valid!", type: "success" });
    } catch {
      setValidation({ msg: "❌ Invalid JSON format", type: "error" });
    }
  };

  // Download
  const handleDownload = () => {
    try {
      const blob = new Blob([jsonText], { type: "application/json" });
      const link = document.createElement("a");
      link.href = URL.createObjectURL(blob);
      link.download = "data.json";
      link.click();
      setValidation({ msg: "📥 JSON downloaded!", type: "success" });
    } catch {
      setValidation({ msg: "❌ Failed to download JSON", type: "error" });
    }
  };

  // Load sample
  const handleLoadSample = async () => {
    try {
      const res = await fetch("https://jsonplaceholder.typicode.com/todos/1");
      const data = await res.json();
      const pretty = JSON.stringify(data, null, 2);
      setJsonText(pretty);
      setParsed(pretty);
      setValidation({ msg: "✅ Sample JSON loaded!", type: "success" });
    } catch {
      setValidation({ msg: "❌ Failed to load sample JSON", type: "error" });
    }
  };

  return (
    <div className="mt-4 flex flex-wrap gap-2">
      <Button variant="secondary" onClick={handleBeautify}>✨ Beautify</Button>
      <Button variant="secondary" onClick={handleValidate}>🔍 Validate</Button>
      <Button variant="secondary" onClick={handleDownload}>💾 Download</Button>
      <Button variant="secondary" onClick={handleLoadSample}>📥 Load Sample</Button>
    </div>
  );
}

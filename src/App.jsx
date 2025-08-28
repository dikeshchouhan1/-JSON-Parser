// src/App.jsx
import React, { useState, useEffect, useCallback } from "react";
import Header from "./components/Header";
import Editor from "./components/Editor";
import Controls from "./components/Controls";
import Output from "./components/Output";
import Footer from "./components/Footer";
import Button from "./components/Button";
import { tryParseJSON } from "./utils/helpers";

export default function App() {
  const [jsonText, setJsonText] = useState("");
  const [parsedPreview, setParsedPreview] = useState("");
  const [validation, setValidation] = useState({
    type: "info",
    msg: "No validation yet",
  });
  const [isUserEdited, setIsUserEdited] = useState(false);

  // 🔹 Update on user typing
  const handleEditorChange = (val) => {
    setJsonText(val);
    setIsUserEdited(true);
  };

  // 🔹 Auto-validate JSON
  useEffect(() => {
    if (!jsonText.trim()) {
      setParsedPreview("");
      setValidation({ type: "info", msg: "No input yet" });
      return;
    }

    const result = tryParseJSON(jsonText);

    if (result.valid) {
      setParsedPreview(JSON.stringify(result.data, null, 2));
      setValidation({ type: "success", msg: "✅ JSON parsed successfully!" });
    } else if (isUserEdited) {
      setParsedPreview("");
      setValidation({ type: "error", msg: "❌ Invalid JSON format" });
    }
  }, [jsonText, isUserEdited]);

  // 🔹 Color mapping
  const validationColor =
    validation.type === "success"
      ? "text-green-600"
      : validation.type === "error"
      ? "text-red-600"
      : "text-gray-500";

  // 🔹 Copy handler
  const handleCopy = useCallback(async () => {
    if (!parsedPreview) return;
    try {
      await navigator.clipboard.writeText(parsedPreview);
      setValidation({ type: "success", msg: "📋 Copied to clipboard!" });
    } catch {
      setValidation({ type: "error", msg: "❌ Failed to copy" });
    }
  }, [parsedPreview]);

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-100 to-white p-4 md:p-6">
      <div className="max-w-6xl mx-auto flex flex-col gap-6">
        {/* Header */}
        <Header />

        {/* Main */}
        <main className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Left - Editor + Controls */}
          <section className="flex flex-col bg-white rounded-2xl shadow-sm p-4 md:p-6">
            <Editor
              value={jsonText}
              onChange={handleEditorChange}
              placeholder={"Paste JSON here or load a sample from API"}
            />

            {/* Controls */}
            <Controls
              jsonText={jsonText}
              setJsonText={(val) => {
                setJsonText(val);
                setIsUserEdited(false); // Loader won’t trigger ❌
              }}
              setParsed={setParsedPreview}
              setValidation={setValidation} // ✅ unified
            />

            {/* Validation message */}
            <div className={`mt-3 text-sm font-medium ${validationColor}`}>
              {validation.msg}
            </div>
          </section>

          {/* Right - Output */}
          <section className="flex flex-col bg-white rounded-2xl shadow-sm p-4 md:p-6">
            <Output
              parsed={parsedPreview || "// Nothing to preview yet"}
              validation={validation.msg}
            />
            <div className="mt-4 flex flex-wrap gap-2 justify-end">
              <Button
                variant="secondary"
                onClick={handleCopy}
                disabled={!parsedPreview}
              >
                📋 Copy Preview
              </Button>
            </div>
          </section>
        </main>

        {/* Footer */}
        <Footer />
      </div>
    </div>
  );
}

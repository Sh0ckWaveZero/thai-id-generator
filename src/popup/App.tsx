import { useState, useEffect } from "react";
import { generateThaiID, formatThaiID } from "../lib/thai-id";
import "./index.css";

export default function App() {
  const [currentId, setCurrentId] = useState<string>("");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    // Generate initial ID
    handleGenerate();
  }, []);

  const handleGenerate = () => {
    setCurrentId(generateThaiID());
    setCopied(false);
  };

  const handleCopy = async () => {
    if (!currentId) return;
    try {
      await navigator.clipboard.writeText(currentId);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Failed to copy text: ", err);
    }
  };

  return (
    <div className="container">
      <div className="glass-card">
        <header>
          <h1>Thai ID Generator</h1>
          <p>Generate valid Thai National IDs</p>
        </header>

        <div className="id-display" onClick={handleCopy} title="Click to copy">
          <span className="id-text">
            {currentId ? formatThaiID(currentId) : "0-0000-00000-00-0"}
          </span>
          <button
            className={`icon-btn ${copied ? "success" : ""}`}
            aria-label="Copy to clipboard"
          >
            {copied ? (
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <polyline points="20 6 9 17 4 12"></polyline>
              </svg>
            ) : (
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect>
                <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path>
              </svg>
            )}
          </button>
        </div>

        <div className="actions">
          <button className="primary-btn" onClick={handleGenerate}>
            Generate New ID
          </button>
        </div>
      </div>
    </div>
  );
}

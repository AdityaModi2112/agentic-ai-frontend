import React, { useState } from "react";
import axios from "axios";

const API_BASE = process.env.REACT_APP_API_BASE_URL || "http://localhost:5000";

export default function PptInfographicPage() {
  const [topic, setTopic] = useState("");
  const [gradeLevel, setGradeLevel] = useState("");
  const [reference, setReference] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState(null);

  const handleGenerate = async () => {
    if (!topic || !gradeLevel || !reference) {
      setError("Please fill all fields to generate visuals.");
      return;
    }
    setLoading(true);
    setError("");
    setResult(null);
    try {
      const { data } = await axios.post(`${API_BASE}/api/generate-visuals`, {
        topic,
        gradeLevel,
        reference,
      });
      setResult(data);
    } catch (e) {
      console.error(e);
      setError(e?.response?.data?.error || "Failed to generate visuals.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-3xl mx-auto bg-white shadow-md rounded-lg p-6">
        <h1 className="text-2xl font-bold mb-4 text-center text-blue-600">
          🖼️ Auto PPT & Infographic Generator
        </h1>

        {/* Inputs */}
        <input
          type="text"
          placeholder="Enter Topic"
          className="w-full p-3 border rounded mb-3"
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
        />
        <input
          type="text"
          placeholder="Enter Grade Level (e.g., Grade 5)"
          className="w-full p-3 border rounded mb-3"
          value={gradeLevel}
          onChange={(e) => setGradeLevel(e.target.value)}
        />
        <textarea
          placeholder="Paste your lesson content or key points here..."
          className="w-full p-3 border rounded mb-3"
          rows="6"
          value={reference}
          onChange={(e) => setReference(e.target.value)}
        />

        {error && (
          <div className="mb-3 p-3 rounded bg-red-50 text-red-700 text-sm">
            {error}
          </div>
        )}

        <button
          onClick={handleGenerate}
          disabled={loading}
          className="w-full bg-blue-500 text-white py-3 rounded hover:bg-blue-600 disabled:opacity-60"
        >
          {loading ? "Generating Visuals..." : "Generate"}
        </button>

        {/* Results */}
        {result && (
          <div className="mt-6 flex flex-col items-center gap-6">
            {/* PPT Download */}
            {result.pptFile && (
              <a
                href={`${API_BASE}/${result.pptFile}`}
                download
                className="w-full text-center bg-green-500 text-white px-4 py-3 rounded hover:bg-green-600 font-semibold"
              >
                ⬇️ Download Presentation (PPTX)
              </a>
            )}

            {/* Infographic Display */}
            {result.infographicUrl && (
              <div className="w-full">
                <h3 className="text-lg font-semibold mb-2 text-center">Infographic</h3>
                <img
                  src={result.infographicUrl}
                  alt="Generated Infographic"
                  className="w-full h-auto rounded-lg border shadow-md"
                />
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
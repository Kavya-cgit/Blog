// src/api/analyze.js
export async function analyzeText(text) {
  try {
    const response = await fetch("http://127.0.0.1:5000/analyze", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ text }),
    });

    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Error analyzing text:", error);
    return { sentiment: "error", keywords: [] };
  }
}

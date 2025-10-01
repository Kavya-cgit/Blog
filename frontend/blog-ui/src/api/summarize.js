// src/api/summarize.js
export async function summarizeText(text) {
  try {
    const response = await fetch("http://127.0.0.1:5000/summarize", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ text }),
    });

    const data = await response.json();
    return data.summary;
  } catch (error) {
    console.error("Error summarizing text:", error);
    return "Summary error!";
  }
}

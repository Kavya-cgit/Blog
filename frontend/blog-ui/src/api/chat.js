// src/api/chat.js
export async function chatWithAssistant(query) {
  try {
    const response = await fetch("http://127.0.0.1:5000/chat", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ query }),
    });

    const data = await response.json();
    return data.response;
  } catch (error) {
    console.error("Chat error:", error);
    return "Error responding.";
  }
}

// src/api/generate.js
export async function generateBlog(topic) {
  try {
    const response = await fetch("http://127.0.0.1:5000/generate", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ topic }),
    });

    const data = await response.json();
    return data.generated_blog;
  } catch (error) {
    console.error("Error generating blog:", error);
    return "Something went wrong!";
  }
}

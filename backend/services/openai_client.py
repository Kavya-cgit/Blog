# services/openai_client.py

from transformers import pipeline, set_seed

# BLOG GENERATOR
generator = pipeline('text-generation', model='gpt2-medium')
set_seed(42)

def generate_blog(prompt):
    try:
        result = generator(f"Blog Post: {prompt}", max_length=300, num_return_sequences=1)
        return result[0]['generated_text'].strip()
    except Exception as e:
        return f"Error generating blog: {str(e)}"



# BLOG SUMMARIZER
summarizer = pipeline("summarization", model="facebook/bart-large-cnn")

def summarize_blog(content):
    summary = summarizer(content, max_length=100, min_length=30, do_sample=False)
    return summary[0]['summary_text'].strip()


# CHATBOT (fallback)
chat_engine = pipeline("text-generation", model="microsoft/DialoGPT-medium")

def chat_with_ai(query):
    reply = chat_engine(query, max_length=100, num_return_sequences=1)
    return reply[0]['generated_text'].strip()

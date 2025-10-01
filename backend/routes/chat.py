from flask import Blueprint, request, jsonify
from services.openai_client import chat_with_ai

chat_bp = Blueprint('chat', __name__)

@chat_bp.route('/chat', methods=['POST'])
def chat():
    data = request.json
    query = data.get('query', '')
    if not query:
        return jsonify({'error': 'Query is required'}), 400
    response = chat_with_ai(query)
    return jsonify({'response': response})

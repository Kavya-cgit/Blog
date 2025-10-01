from flask import Blueprint, request, jsonify
from services.openai_client import summarize_blog

summarize_bp = Blueprint('summarize', __name__)

@summarize_bp.route('/summarize', methods=['POST'])
def summarize():
    try:
        data = request.json
        content = data.get('content', '')
        print("Summarize content received:", content)  # Optional log

        if not content:
            return jsonify({'error': 'Content is required'}), 400

        summary = summarize_blog(content)
        return jsonify({'summary': summary})

    except Exception as e:
        return jsonify({'error': str(e)}), 500

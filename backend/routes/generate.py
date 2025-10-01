from flask import Blueprint, request, jsonify
from services.openai_client import generate_blog

generate_bp = Blueprint('generate', __name__)

@generate_bp.route('/generate', methods=['POST'])
def generate():
    try:
        data = request.json
        prompt = data.get('prompt', '')
        print("Received prompt:", prompt)  # 🔍 For debugging

        if not prompt:
            return jsonify({'error': 'Prompt is required'}), 400

        blog = generate_blog(prompt)
        return jsonify({'blog': blog})

    except Exception as e:
        return jsonify({'error': str(e)}), 500


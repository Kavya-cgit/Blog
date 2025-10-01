from flask import Blueprint, request, jsonify
from utils.text_utils import analyze_text

analyze_bp = Blueprint('analyze', __name__)

@analyze_bp.route('/analyze', methods=['POST'])
def analyze():
    data = request.json
    content = data.get('content', '')
    if not content:
        return jsonify({'error': 'Content is required'}), 400
    analysis = analyze_text(content)
    return jsonify(analysis)

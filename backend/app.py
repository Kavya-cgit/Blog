from flask import Flask
from flask_cors import CORS
from config import Config

from routes.generate import generate_bp
from routes.summarize import summarize_bp
from routes.analyze import analyze_bp
from routes.chat import chat_bp

app = Flask(__name__)
app.config.from_object(Config)
CORS(app)

# Register Blueprints
app.register_blueprint(generate_bp)
app.register_blueprint(summarize_bp)
app.register_blueprint(analyze_bp)
app.register_blueprint(chat_bp)

@app.route('/')
def home():
    return {"message": "AI Blogging Backend Running ✅"}

if __name__ == '__main__':
    app.run(debug=app.config['DEBUG'], host=app.config['HOST'], port=app.config['PORT'])
